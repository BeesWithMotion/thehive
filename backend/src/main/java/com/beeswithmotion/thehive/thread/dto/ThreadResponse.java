package com.beeswithmotion.thehive.thread.dto;

import com.beeswithmotion.thehive.image.dto.ImageResponse;

public record ThreadResponse(
        Long threadId,
        String boardAbbreviation,
        String threadTitle,
        String threadDescription,
        String threadAuthor,
        String threadDate,
        ImageResponse image
) {}
