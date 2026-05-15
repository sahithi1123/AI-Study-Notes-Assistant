package com.example.AI_Study_Notes_Assistant.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "pdf_documents")
@Data
public class PdfDocument {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String fileName;

    private String subjectName;

    @Column(length = 1000)
    private String description;

    private LocalDateTime uploadedAt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    @JsonIgnore
    private User user;

    @OneToMany(mappedBy = "pdfDocument", cascade = CascadeType.ALL)
    private List<ChatMessage> chatMessages;

    @PrePersist
    public void prePersist() {
        this.uploadedAt = LocalDateTime.now();
    }

    public PdfDocument() {
    }

    public PdfDocument(String fileName, String subjectName, String description, LocalDateTime uploadedAt) {
        this.fileName = fileName;
        this.subjectName = subjectName;
        this.description = description;
        this.uploadedAt = uploadedAt;
    }
}
