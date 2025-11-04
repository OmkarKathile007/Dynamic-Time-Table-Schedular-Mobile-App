import { create } from "zustand";

/**
 * Global state store for managing app data
 * Manages: subjects, faculty, rooms, groups, and generated timetable
 */
export const useAppStore = create((set) => ({
  // Data collections
  subjects: [],
  faculty: [],
  rooms: [],
  groups: [],
  timetable: {},

  // Subject actions
  addSubject: (subject) =>
    set((state) => ({
      subjects: [...state.subjects, { ...subject, id: Date.now() }],
    })),
  updateSubject: (id, subject) =>
    set((state) => ({
      subjects: state.subjects.map((s) =>
        s.id === id ? { ...subject, id } : s,
      ),
    })),
  deleteSubject: (id) =>
    set((state) => ({
      subjects: state.subjects.filter((s) => s.id !== id),
    })),
  setSubjects: (subjects) => set({ subjects }),

  // Faculty actions
  addFaculty: (facultyMember) =>
    set((state) => ({
      faculty: [...state.faculty, { ...facultyMember, id: Date.now() }],
    })),
  updateFaculty: (id, facultyMember) =>
    set((state) => ({
      faculty: state.faculty.map((f) =>
        f.id === id ? { ...facultyMember, id } : f,
      ),
    })),
  deleteFaculty: (id) =>
    set((state) => ({
      faculty: state.faculty.filter((f) => f.id !== id),
    })),
  setFaculty: (faculty) => set({ faculty }),

  // Rooms actions
  addRoom: (room) =>
    set((state) => ({
      rooms: [...state.rooms, { ...room, id: Date.now() }],
    })),
  updateRoom: (id, room) =>
    set((state) => ({
      rooms: state.rooms.map((r) => (r.id === id ? { ...room, id } : r)),
    })),
  deleteRoom: (id) =>
    set((state) => ({
      rooms: state.rooms.filter((r) => r.id !== id),
    })),
  setRooms: (rooms) => set({ rooms }),

  // Groups actions
  addGroup: (group) =>
    set((state) => ({
      groups: [...state.groups, { ...group, id: Date.now() }],
    })),
  updateGroup: (id, group) =>
    set((state) => ({
      groups: state.groups.map((g) => (g.id === id ? { ...group, id } : g)),
    })),
  deleteGroup: (id) =>
    set((state) => ({
      groups: state.groups.filter((g) => g.id !== id),
    })),
  setGroups: (groups) => set({ groups }),

  // Timetable actions
  setTimetable: (timetable) => set({ timetable }),
  updateTimetableClass: (day, index, updatedClass) =>
    set((state) => {
      const dayClasses = [...(state.timetable[day] || [])];
      dayClasses[index] = updatedClass;
      return {
        timetable: {
          ...state.timetable,
          [day]: dayClasses,
        },
      };
    }),
  deleteTimetableClass: (day, index) =>
    set((state) => ({
      timetable: {
        ...state.timetable,
        [day]: state.timetable[day].filter((_, i) => i !== index),
      },
    })),

  // Clear all data
  clearAllData: () =>
    set({
      subjects: [],
      faculty: [],
      rooms: [],
      groups: [],
      timetable: {},
    }),
}));
