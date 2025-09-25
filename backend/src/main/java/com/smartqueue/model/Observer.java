package com.smartqueue.model;

public interface Observer {
    void update(Queue queue, String action);
}
