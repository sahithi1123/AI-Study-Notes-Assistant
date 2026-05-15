package com.example.AI_Study_Notes_Assistant.repository;

import com.example.AI_Study_Notes_Assistant.model.ChatMessage;
import com.example.AI_Study_Notes_Assistant.model.PdfDocument;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ChatMessageRepository extends JpaRepository<ChatMessage,Long> {
    List<ChatMessage> findByPdfDocumentOrderByCreatedAtAsc(PdfDocument pdfDocument);
}
