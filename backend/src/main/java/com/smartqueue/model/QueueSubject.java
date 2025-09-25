package com.smartqueue.model;

import java.util.ArrayList;
import java.util.List;

public class QueueSubject implements Subject {
    private List<Observer> observers = new ArrayList<>();

    @Override
    public void registerObserver(Observer o) { observers.add(o); }

    @Override
    public void removeObserver(Observer o) { observers.remove(o); }

    @Override
    public void notifyObservers(Queue queue, String action) {
        for (Observer o : observers) {
            o.update(queue, action);
        }
    }
}

