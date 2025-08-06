import React, { useEffect, useState, type Dispatch, type FC, type FormEvent, type SetStateAction } from 'react'
import type { ITeacherType } from '../types'

interface Props {
  setData: Dispatch<SetStateAction<ITeacherType[]>>
  editingItem: ITeacherType | null
  setEditingItem: Dispatch<SetStateAction<ITeacherType | null>>
}

const FormControl:FC<Props> = ({setData, editingItem, setEditingItem}) => {
  const [name, setName] = useState<string>("")
  const [age, setAge] = useState<string>("")
  const [address, setAddress] = useState<string>("")
  const [salary, setSalary] = useState<string>("")
  const [phone, setPhone] = useState<string>("")

  useEffect(() => {
    if(editingItem) {
      setName(editingItem.name)
      setAge(editingItem.age?.toString() || '')
      setAddress(editingItem.address)
      setSalary(editingItem.salary?.toString() || '')
      setPhone(editingItem.phone)
    }
  }, [editingItem])

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if(editingItem) {
      setData(prev => {
        return prev.map((item) => item.id === editingItem.id ? {...item, name, age, address, salary, phone} : item)
      })
      setEditingItem(null)
    } else {
      let newTeacher: ITeacherType = {
        id: Date.now(),
        name,
        age,
        address,
        salary,
        phone,
      }
      setData((prev) => [...prev, newTeacher])
    }
    setName("")
    setAge("")
    setAddress("")
    setSalary("")
    setPhone("")
  }

  return (
    <div className="relative size-100 bg-white rounded-lg p-6">
      <h1 className="font-medium text-2xl text-center pb-6">TEACHER ADD</h1>

      <form onSubmit={handleSubmit} className="flex flex-col items-center gap-4">
        <input value={name} onChange={e => setName(e.target.value)}
          name="name"
          type="text"
          className="border w-[100%] h-[40px] outline-none px-[15px]"
          placeholder="O'qituvchi ismini kiriting:"
          required
        />
        <input value={age} onChange={e => setAge(e.target.value)}
          name="age"
          type="number"
          className="border w-[100%] h-[40px] outline-none px-[15px]"
          placeholder="O'qituvchi yoshini kiriting:"
          required
        />
        <input value={address} onChange={e => setAddress(e.target.value)}
          name="address"
          type="text"
          className="border w-[100%] h-[40px] outline-none px-[15px]"
          placeholder="O'qituvchi addresini kiriting:"
          required
        />
        <input value={salary} onChange={e => setSalary(e.target.value)}
          name="salary"
          type="number"
          className="border w-[100%] h-[40px] outline-none px-[15px]"
          placeholder="O'qituvchi maoshini kiriting:"
          required
        />
        <input value={phone} onChange={e => setPhone(e.target.value)}
          name="phone"
          type="text"
          className="border w-[100%] h-[40px] outline-none px-[15px]"
          placeholder="O'qituvchi raqamini kiriting:"
          required
        />

        <button
          type="submit"
          className="border w-[100%] h-[40px] mt-[5px] text-white bg-[dodgerblue] cursor-pointer hover:opacity-75"
        >
          Saqlash
        </button>
      </form>
    </div>
  )
}

export default React.memo(FormControl)