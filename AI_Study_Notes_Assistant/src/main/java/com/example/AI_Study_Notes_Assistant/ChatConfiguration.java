//package com.example.AI_Study_Notes_Assistant;
//
//import org.springframework.ai.chat.client.ChatClient;
//import org.springframework.ai.chat.model.ChatModel;
//import org.springframework.ai.embedding.EmbeddingModel;
//import org.springframework.ai.ollama.OllamaEmbeddingModel;
//import org.springframework.beans.factory.annotation.Qualifier;
//import org.springframework.context.annotation.Bean;
//import org.springframework.context.annotation.Configuration;
//import org.springframework.context.annotation.Primary;
//
//@Configuration
//public class ChatConfiguration {
//
//    @Bean
//    public ChatClient chatClient(@Qualifier("openAiChatModel") ChatModel chatModel){
//        return ChatClient.builder(chatModel).build();
//    }
//
//    @Bean
//    @Primary
//    public EmbeddingModel embeddingModel(
//            @Qualifier("ollamaEmbeddingModel")
//            EmbeddingModel embeddingModel) {
//
//        return embeddingModel;
//    }
//}
