import React, { type Dispatch, type FC, type SetStateAction } from 'react'
import type { ITeacherType } from '../types'

interface Props {
  data: ITeacherType[]
  onDelete: (id: number) => void
  setEditingItem: Dispatch<SetStateAction<ITeacherType | null>>
}

const TeacherView:FC<Props> = ({data, onDelete, setEditingItem}) => {
  return (
    <div className="overflow-x-auto w-full max-w-4xl mx-auto mt-10">
      <table className="min-w-full bg-white rounded-xl shadow-lg overflow-hidden">
        <thead className="bg-gray-200 text-gray-700 text-left text-sm uppercase">
          <tr>
            <th className="px-6 py-3">ID</th>
            <th className="px-6 py-3">Name</th>
            <th className="px-6 py-3">Age</th>
            <th className="px-6 py-3">Address</th>
            <th className="px-6 py-3">Salary</th>
            <th className="px-6 py-3">Phone</th>
            <th className="px-6 py-3 text-center">Actions</th>
          </tr>
        </thead>
        <tbody className="text-gray-700">
          {data?.map((teacher: ITeacherType, index) => (
            <tr key={teacher.id} className="border-t">
              <td className="px-6 py-4">{index + 1}</td>
              <td className="px-6 py-4">{teacher.name}</td>
              <td className="px-6 py-4">{teacher.age}</td>
              <td className="px-6 py-4">{teacher.address}</td>
              <td className="px-6 py-4">{teacher.salary}</td>
              <td className="px-6 py-4">{teacher.phone}</td>
              <td className="px-6 py-4">
                <div className="flex justify-center gap-2">
                  <button onClick={() => setEditingItem(teacher)}
                    className="bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-1 rounded-lg text-sm"
                  >
                    Update
                  </button>
                  <button onClick={() => onDelete(teacher.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-lg text-sm"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default React.memo(TeacherView)