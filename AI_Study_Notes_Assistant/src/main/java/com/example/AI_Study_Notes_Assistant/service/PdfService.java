package com.example.AI_Study_Notes_Assistant.service;

import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.springframework.ai.document.Document;
import org.springframework.ai.transformer.splitter.TokenTextSplitter;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Collections;
import java.util.List;

@Service
public class PdfService {

    public List<Document> uploadPdf(MultipartFile file,
                                    Long userId,
                                    Long pdfId,
                                    String subjectName) {

        try {

            // LOAD PDF
            PDDocument document =
                    Loader.loadPDF(file.getBytes());

            // EXTRACT TEXT
            PDFTextStripper stripper =
                    new PDFTextStripper();

            String text =
                    stripper.getText(document);

            document.close();

            // CREATE DOCUMENT
            Document doc = new Document(text);

            // SPLIT INTO CHUNKS
            TokenTextSplitter splitter =
                    TokenTextSplitter.builder()
                            .withChunkSize(500)
                            .build();

            List<Document> chunks =
                    splitter.split(doc);

            // ADD METADATA
            for (Document chunk : chunks) {

                chunk.getMetadata().put("userId", userId);

                chunk.getMetadata().put("pdfId", pdfId);

                chunk.getMetadata().put(
                        "subjectName",
                        subjectName
                );

                chunk.getMetadata().put(
                        "fileName",
                        file.getOriginalFilename()
                );
            }

            return chunks;

        } catch (IOException e) {

            e.printStackTrace();

            return Collections.emptyList();
        }
    }
}