package com.example.AI_Study_Notes_Assistant.controller;

import com.example.AI_Study_Notes_Assistant.model.ChatMessage;
import com.example.AI_Study_Notes_Assistant.model.PdfDocument;
import com.example.AI_Study_Notes_Assistant.repository.PdfRepository;
import com.example.AI_Study_Notes_Assistant.service.ChatMessageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/chat")
@CrossOrigin(origins = "http://localhost:5173/",allowCredentials = "true")
public class ChatMessageController {
    @Autowired
    ChatMessageService cs;

    @Autowired
    private PdfRepository pdfRepo;

    /* SAVE CHAT */

    @PostMapping("/save")
    public ChatMessage saveChat(@RequestBody Map<String, Object> data) {
        Long pdfId = Long.valueOf(data.get("pdfId").toString());
        String question = data.get("question").toString();
        String answer = data.get("answer").toString();
        PdfDocument pdfDocument = pdfRepo.findById(pdfId).orElseThrow();
        return cs.saveChat(question, answer, pdfDocument);
    }

    /* GET CHAT HISTORY **/
    @GetMapping("/history")
    public List<ChatMessage> getHistory(@RequestParam Long pdfId) {
        PdfDocument pdfDocument = pdfRepo.findById(pdfId).orElseThrow();
        return cs.getChatHistory(pdfDocument);
    }
}
