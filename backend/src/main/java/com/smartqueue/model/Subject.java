package com.smartqueue.model;

public interface Subject {
    void registerObserver(Observer o);
    void removeObserver(Observer o);
    void notifyObservers(Queue queue, String action);
}
