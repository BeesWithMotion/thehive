package com.beeswithmotion.thehive.thread;

import com.beeswithmotion.thehive.thread.dto.CreateThreadRequest;
import com.beeswithmotion.thehive.thread.dto.ThreadResponse;
import jakarta.validation.Valid;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/boards/{boardAbbreviation}/threads")
public class ThreadController {
    private final ThreadService threadService;

    public ThreadController(ThreadService threadService) {
        this.threadService = threadService;
    }

    @GetMapping
    public ResponseEntity<List<ThreadResponse>> getThreads(@PathVariable String boardAbbreviation) {
        return threadService.getThreadsByBoardAbbreviation(boardAbbreviation);
    }

    @GetMapping("/{threadId}")
    public ResponseEntity<ThreadResponse> getThread(@PathVariable String boardAbbreviation, @PathVariable Long threadId) {
        return threadService.getThreadByBoardAbbreviationAndThreadId(boardAbbreviation, threadId);
    }

    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    public ThreadResponse createThread(@PathVariable String boardAbbreviation, @Valid @RequestBody CreateThreadRequest request, Authentication authentication) {
        String username = authentication.getName();

        return threadService.createThread(boardAbbreviation, request, null, username);
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ThreadResponse createThreadMultipart(
            @PathVariable String boardAbbreviation,
            @Valid @RequestPart("thread") CreateThreadRequest request,
            @RequestPart(value = "image", required = false)MultipartFile image,
            Authentication authentication
    ) {
        String username = authentication.getName();

        return threadService.createThread(boardAbbreviation, request, image, username);
    }
}
