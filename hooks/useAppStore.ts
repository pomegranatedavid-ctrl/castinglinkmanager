import { useState, useEffect } from 'react';
import { Actor, Project, Booking, BookingStatus, Producer } from '../types';
import { MOCK_ACTORS, MOCK_PROJECTS, MOCK_BOOKINGS, MOCK_PRODUCERS } from '../constants';

const STORAGE_KEYS = {
  ACTORS: 'castinglink_actors',
  PROJECTS: 'castinglink_projects',
  BOOKINGS: 'castinglink_bookings',
  PRODUCERS: 'castinglink_producers',
  GLOBAL_FIELDS: 'castinglink_global_fields'
};

export const useAppStore = () => {
  // Initialize state from localStorage or mocks
  const [actors, setActors] = useState<Actor[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ACTORS);
    return saved ? JSON.parse(saved) : MOCK_ACTORS;
  });

  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.PROJECTS);
    return saved ? JSON.parse(saved) : MOCK_PROJECTS;
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.BOOKINGS);
    return saved ? JSON.parse(saved) : MOCK_BOOKINGS;
  });

  const [producers, setProducers] = useState<Producer[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.PRODUCERS);
    return saved ? JSON.parse(saved) : MOCK_PRODUCERS;
  });

  const [globalCustomFields, setGlobalCustomFields] = useState<string[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.GLOBAL_FIELDS);
    return saved ? JSON.parse(saved) : [];
  });

  // Persist to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ACTORS, JSON.stringify(actors));
  }, [actors]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PRODUCERS, JSON.stringify(producers));
  }, [producers]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.GLOBAL_FIELDS, JSON.stringify(globalCustomFields));
  }, [globalCustomFields]);

  // Handlers
  const handleAddActor = (actor: Actor) => {
    setActors(prev => [...prev, actor]);
  };

  const handleUpdateActor = (updatedActor: Actor) => {
    setActors(prev => prev.map(a => a.id === updatedActor.id ? updatedActor : a));
  };

  const handleAddProject = (project: Project) => {
    setProjects(prev => [...prev, project]);
  };

  const handleUpdateProject = (updatedProject: Project) => {
    setProjects(prev => prev.map(p => p.id === updatedProject.id ? updatedProject : p));
  };
  
  const handleAddProducer = (producer: Producer) => {
    setProducers(prev => [...prev, producer]);
  };
  
  const handleUpdateProducer = (updatedProducer: Producer) => {
    setProducers(prev => prev.map(p => p.id === updatedProducer.id ? updatedProducer : p));
  };

  const handleCreateBooking = (actorId: string, selectedProjectId: string, budgetPerActor: number) => {
    const newBooking: Booking = {
      id: `b${Date.now()}`,
      projectId: selectedProjectId,
      actorId: actorId,
      status: BookingStatus.Booked,
      standardHours: 6,
      workedHours: 0,
      baseFee: budgetPerActor,
      overtimeFee: 0
    };
    setBookings(prev => [...prev, newBooking]);
  };

  const handleUpdateBooking = (updatedBooking: Booking) => {
    setBookings(prev => prev.map(b => b.id === updatedBooking.id ? updatedBooking : b));
  };

  const handleAddGlobalField = (field: string) => {
    if (!globalCustomFields.includes(field)) {
      setGlobalCustomFields(prev => [...prev, field]);
    }
  };

  return {
    actors,
    projects,
    bookings,
    producers,
    globalCustomFields,
    handleAddActor,
    handleUpdateActor,
    handleAddProject,
    handleUpdateProject,
    handleAddProducer,
    handleUpdateProducer,
    handleCreateBooking,
    handleUpdateBooking,
    handleAddGlobalField
  };
};
