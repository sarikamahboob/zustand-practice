import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'

const courseStore = (set) => ({
  courses: [],
  addCourse: (course) => {
    set((state) => ({
      courses: [course, ...state.courses],
    }))
  },
  removeCourse: (id) => {
    set((state) => ({
      courses: state.courses.filter((course) => course.id !== id),
    }))
  },
  toggleCourseStatus: (id) => {
    set((state) => ({
      courses: state.courses.map((course) => {
        if (course.id === id) {
          return { ...course, completed: !course.completed }
        }
        return course
      }),
    }))
  },
})

const useCourseStore = create(
  devtools(
    persist(courseStore, {
      name: 'course-storage',
    })
  )
)

export default useCourseStore