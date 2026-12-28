package com.beeswithmotion.thehive.thread;

import com.beeswithmotion.thehive.image.ImageService;
import com.beeswithmotion.thehive.image.dto.ImageResponse;
import com.beeswithmotion.thehive.post.Post;
import com.beeswithmotion.thehive.post.PostRepository;
import com.beeswithmotion.thehive.thread.dto.CreateThreadRequest;
import com.beeswithmotion.thehive.thread.dto.ThreadResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ThreadService {
    private final ThreadRepository threadRepository;
    private final PostRepository postRepository;
    private final ImageService imageService;

    public ThreadService(ThreadRepository threadRepository, PostRepository postRepository, ImageService imageService) {
        this.threadRepository = threadRepository;
        this.postRepository = postRepository;
        this.imageService = imageService;
    }

    public ResponseEntity<List<ThreadResponse>> getThreadsByBoardAbbreviation(String boardAbbreviation) {
        List<ThreadResponse> threads = threadRepository.findByBoardAbbreviation(boardAbbreviation)
                .stream()
                .map(this::toThreadResponse)
                .toList();

        return ResponseEntity.ok(threads);
    }

    public ResponseEntity<ThreadResponse> getThreadByBoardAbbreviationAndThreadId(String boardAbbreviation, Long threadId) {
        Thread thread = threadRepository.findByBoardAbbreviationAndThreadId(boardAbbreviation, threadId);
        return ResponseEntity.ok(toThreadResponse(thread));
    }

    public ThreadResponse createThread(String boardAbbreviation, CreateThreadRequest request, MultipartFile imageFile, String author) {
        Thread thread = new Thread();

        thread.setBoardAbbreviation(boardAbbreviation);

        //String author = request.threadAuthor();
        if(author == null || author.isBlank()) {
            author = "Drone";
        }
        String title = request.threadTitle();
        if(title == null || title.isBlank()) {
            title = "Untitled thread";
        }
        String description = request.threadDescription();
        if(description == null || description.isBlank()) {
            description = "";
        }
        thread.setThreadAuthor(author);
        thread.setThreadTitle(title);
        thread.setThreadDescription(description);

        thread.setThreadDate(LocalDateTime.now());

        Thread createdThread = threadRepository.save(thread);

        Post originPost = new Post();
        originPost.setThreadId(createdThread.getThreadId());
        originPost.setPostContent(description);
        originPost.setPostAuthor(author);
        originPost.setPostDate(createdThread.getThreadDate());
        originPost.setOriginPost(true);

        Post savedOriginPost = postRepository.save(originPost);

        imageService.saveImage(savedOriginPost.getPostId(), imageFile);

        return toThreadResponse(createdThread);
    }

    private ThreadResponse toThreadResponse(Thread thread) {
        Post originPost = postRepository.findByThreadId(thread.getThreadId())
                .stream()
                .filter(Post::isOriginPost)
                .findFirst()
                .orElse(null);

        ImageResponse image = originPost == null
                ? null
                : imageService.getImageResponseByPostId(originPost.getPostId());

        return new ThreadResponse(
                thread.getThreadId(),
                thread.getBoardAbbreviation(),
                thread.getThreadTitle(),
                thread.getThreadDescription(),
                thread.getThreadAuthor(),
                thread.getThreadDate().toString(),
                image
        );
    }
}
