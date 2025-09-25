package com.smartqueue.model;

public class DisplayBoard implements Observer {
    private String location;

    public DisplayBoard(String location) { this.location = location; }

    @Override
    public void update(Queue queue, String action) {
        System.out.println("📺 [" + location + "] " 
            + "Action: " + action 
            + " | Customer: " + queue.getCustomerName() 
            + " | Status: " + queue.getStatus());
    }
}
