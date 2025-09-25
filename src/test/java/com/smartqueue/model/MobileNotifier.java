package com.smartqueue.model;

public class MobileNotifier implements Observer {
    private String phoneNumber;
    public MobileNotifier(String phoneNumber) { this.phoneNumber = phoneNumber; }

    @Override
    public void update(Queue queue) {
        System.out.println("SMS to " + phoneNumber + ": "
            + queue.getCustomerName() + " is " + queue.getStatus());
    }
}
