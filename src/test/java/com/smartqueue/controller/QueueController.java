package com.smartqueue.controller;

import com.smartqueue.model.*;
import com.smartqueue.repository.QueueRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/queue")
@CrossOrigin(origins = "http://localhost:5173") // allow frontend
public class QueueController {

    @Autowired
    private QueueRepository queueRepository;

    private QueueSubject queueSubject = new QueueSubject();

    public QueueController() {
        queueSubject.registerObserver(new DisplayBoard("Main Hall"));
        queueSubject.registerObserver(new MobileNotifier("0812345678"));
    }

    @PostMapping("/add")
    public Queue addQueue(@RequestBody Queue queue) {
        queue.setStatus("WAITING");
        Queue saved = queueRepository.save(queue);
        queueSubject.notifyObservers(saved);
        return saved;
    }

    @PutMapping("/update/{id}")
    public Queue updateQueue(@PathVariable Long id, @RequestParam String status) {
        Queue q = queueRepository.findById(id).orElseThrow();
        q.setStatus(status);
        Queue updated = queueRepository.save(q);
        queueSubject.notifyObservers(updated);
        return updated;
    }

    @GetMapping("/all")
    public List<Queue> getAll() {
        return queueRepository.findAll();
    }
}
