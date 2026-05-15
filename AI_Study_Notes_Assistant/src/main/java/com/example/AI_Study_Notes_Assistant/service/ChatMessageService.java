package com.example.AI_Study_Notes_Assistant.service;

import com.example.AI_Study_Notes_Assistant.model.ChatMessage;
import com.example.AI_Study_Notes_Assistant.model.PdfDocument;
import com.example.AI_Study_Notes_Assistant.repository.ChatMessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ChatMessageService {
    @Autowired
    ChatMessageRepository cr;

    public ChatMessage saveChat(String question, String answer, PdfDocument pdfDocument) {
        ChatMessage chat = new ChatMessage();
        chat.setQuestion(question);
        chat.setAnswer(answer);
        chat.setPdfDocument(pdfDocument);
        return cr.save(chat);
    }

    /* GET CHAT HISTORY */
    public List<ChatMessage> getChatHistory(PdfDocument pdfDocument) {
        return cr.findByPdfDocumentOrderByCreatedAtAsc(pdfDocument);
    }
}
