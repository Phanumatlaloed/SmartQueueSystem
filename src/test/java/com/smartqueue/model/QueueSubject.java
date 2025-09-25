package com.smartqueue.model;

import java.util.ArrayList;
import java.util.List;

public class QueueSubject implements Subject {
    private List<Observer> observers = new ArrayList<>();

    @Override
    public void registerObserver(Observer observer) {
        observers.add(observer);
    }
    @Override
    public void removeObserver(Observer observer) {
        observers.remove(observer);
    }
    @Override
    public void notifyObservers(Queue queue) {
        for (Observer o : observers) {
            o.update(queue);
        }
    }
}
