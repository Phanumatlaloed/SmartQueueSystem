package com.smartqueue.model;

public class DisplayBoard implements Observer {
    private String location;
    public DisplayBoard(String location) { this.location = location; }

    @Override
    public void update(Queue queue) {
        System.out.println("DisplayBoard [" + location + "] : "
            + queue.getCustomerName() + " - " + queue.getStatus());
    }
}
