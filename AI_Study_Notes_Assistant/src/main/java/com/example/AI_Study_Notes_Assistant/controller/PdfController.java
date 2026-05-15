package com.example.AI_Study_Notes_Assistant.controller;

import com.example.AI_Study_Notes_Assistant.model.PdfDocument;
import com.example.AI_Study_Notes_Assistant.model.User;
import com.example.AI_Study_Notes_Assistant.repository.PdfRepository;
import com.example.AI_Study_Notes_Assistant.service.PdfService;
import jakarta.servlet.http.HttpSession;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.client.advisor.vectorstore.QuestionAnswerAdvisor;
import org.springframework.ai.document.Document;
import org.springframework.ai.vectorstore.SearchRequest;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/pdf")
@CrossOrigin(origins = "http://localhost:5173/", allowCredentials = "true")
public class PdfController {

    @Autowired
    private PdfService ps;

    @Autowired
    private PdfRepository pdr;

    @Autowired
    private HttpSession session;

    private final ChatClient chatClient;
    private final VectorStore vectorStore;

    public PdfController(ChatClient.Builder chatClient,
                         VectorStore vectorStore) {

        this.chatClient = chatClient.build();
        this.vectorStore = vectorStore;
    }

    @PostMapping("/upload")
    public Map<String, Object> uploadPdf(
            @RequestParam("file") MultipartFile file,
            @RequestParam("subjectName") String subjectName,
            @RequestParam("description") String description) {
        Long userId = (Long) session.getAttribute("loggedInUser");
        if (userId == null) {
            return Map.of(
                    "message", "Please Login First"
            );
        }
        User user = new User();
        user.setId(userId);
        PdfDocument pdf = new PdfDocument();
        pdf.setFileName(file.getOriginalFilename());
        pdf.setSubjectName(subjectName);
        pdf.setDescription(description);
        pdf.setUser(user);
        PdfDocument savedPdf = pdr.save(pdf);
        List<Document> docs =
                ps.uploadPdf(
                        file,
                        userId,
                        savedPdf.getId(),
                        subjectName
                );
        vectorStore.add(docs);
        return Map.of(
                "message", "PDF Uploaded Successfully",
                "pdfId", savedPdf.getId()
        );
    }

    @GetMapping("/summarize")
    public String summarize(@RequestParam Long pdfId) {

        Long userId =
                (Long) session.getAttribute("loggedInUser");

        if (userId == null) {
            return "Please Login First";
        }

        SearchRequest searchRequest =
                SearchRequest.builder()
                        .query("Summarize the uploaded study notes")
                        .topK(10)
                        .filterExpression(
                                "userId == " + userId +
                                        " && pdfId == " + pdfId
                        )
                        .build();

        QuestionAnswerAdvisor advisor =
                QuestionAnswerAdvisor.builder(vectorStore)
                        .searchRequest(searchRequest)
                        .build();

        return chatClient.prompt()
                .system("""
                    You are an AI Study Notes Assistant.

                    STRICT RULES:
                    - Answer ONLY from retrieved study notes.
                    - Do NOT say notes are missing if context exists.
                    - Generate concise educational summaries.
                    - Ignore unrelated retrieved chunks.
                    - Never hallucinate external information.
                    """)
                .user("""
                    Generate a clean summary of the uploaded study notes.
                    Include each section in a new line format.
        Important Concepts:
        - Explain important concepts clearly
        Key Definitions:
        - Provide important definitions
        Main Points:
        - Mention main points separately

        Important Formulas:
        - Include formulas if present

        Topic Explanations:
        - Give short explanation for each topic

        Format the response neatly with proper line breaks.
        """)
                .advisors(advisor)
                .call()
                .content();
    }

    @GetMapping("/ask")
    public String askQuestion(
            @RequestParam String question,
            @RequestParam Long pdfId) {

        Long userId =
                (Long) session.getAttribute("loggedInUser");

        if (userId == null) {
            return "Please Login First";
        }

        int topK = 5;

        // QUIZ NEEDS LESS CHUNKS
        if(question.toLowerCase().contains("quiz")) {
            topK = 2;
        }

        SearchRequest searchRequest =
                SearchRequest.builder()
                        .query(question)
                        .topK(topK)
                        .filterExpression(
                                "userId == " + userId +
                                        " && pdfId == " + pdfId
                        )
                        .build();

        QuestionAnswerAdvisor advisor =
                QuestionAnswerAdvisor.builder(vectorStore)
                        .searchRequest(searchRequest)
                        .build();

        return chatClient.prompt()
                .system("""
You are an AI Study Notes Assistant.

Rules:
- Answer only from uploaded notes.
- Keep answers short, clear, and accurate.
- Prefer answers within 3 to 5 lines.
- Do not generate unrelated information.
- If the answer is unavailable in notes, say:
  "The uploaded notes do not contain enough information."
- For greetings like hello,hi,thank you, good morning etc.., reply briefly and naturally.
""")
                .user(question)
                .advisors(advisor)
                .call()
                .content();
    }

    @GetMapping("/quiz")
    public String generateQuiz(@RequestParam Long pdfId) {
        Long userId = (Long) session.getAttribute("loggedInUser");
        if (userId == null) {
            return "Please Login First";
        }
        /* QUIZ NEEDS VERY FEW CHUNKS */
        SearchRequest searchRequest = SearchRequest.builder()
                        .query("quiz questions")
                        .topK(1)
                        .filterExpression(
                                "userId == " + userId +
                                        " && pdfId == " + pdfId
                        )
                        .build();

        QuestionAnswerAdvisor advisor = QuestionAnswerAdvisor.builder(vectorStore)
                                            .searchRequest(searchRequest)
                                            .build();
        return chatClient.prompt()
                .system("""
Generate exactly 5 MCQ questions.
Rules:
- Keep questions simple.
- Put each question on separate line.
- Give 4 options below each question.
- Do not explain answers.
- Keep output concise.
""")
                .user("Generate Quiz")
                .advisors(advisor)
                .call()
                .content();
    }

    @GetMapping("/history")
    public List<PdfDocument> getHistory() {

        Long userId =
                (Long) session.getAttribute("loggedInUser");

        if(userId == null){
            return List.of();
        }

        return pdr.findByUserId(userId);
    }
}