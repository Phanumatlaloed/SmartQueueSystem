package com.smartqueue.model;

public class DatabaseLogger implements Observer {
    @Override
    public void update(Queue queue, String action) {
        System.out.println("🗄 Log -> " + action + " | Queue ID: " + queue.getId());
    }
}
