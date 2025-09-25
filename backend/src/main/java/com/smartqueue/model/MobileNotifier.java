package com.smartqueue.model;

public class MobileNotifier implements Observer {
    private String phoneNumber;

    public MobileNotifier(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }

    @Override
    public void update(Queue queue, String action) {
        System.out.println("📱 Notify to " + phoneNumber
                + ": " + queue.getCustomerName()
                + " (" + action + ")");
    }
}
