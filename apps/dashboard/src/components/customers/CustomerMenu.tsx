'use client'

import { useState, useRef, useEffect } from 'react'
import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react'
import { deleteCustomer } from '@/app/actions/customers'
import EditCustomerModal from './EditCustomerModal'

interface CustomerMenuProps {
    customer: {
        id: string
        name: string
        email: string
        phone: string
        location: string
        avatar: string | null
    }
}

export default function CustomerMenu({ customer }: CustomerMenuProps) {
    const [isOpen, setIsOpen] = useState(false)
    const [showEditModal, setShowEditModal] = useState(false)
    const menuRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    async function handleDelete() {
        if (confirm('Are you sure you want to delete this customer? This will also delete all their bookings.')) {
            await deleteCustomer(customer.id)
        }
    }

    return (
        <div className="relative" ref={menuRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                aria-label="More options"
                className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100 transition-colors"
            >
                <MoreHorizontal className="w-5 h-5" />
            </button>

            {isOpen && (
                <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-10 animate-in fade-in zoom-in-95 duration-100">
                    <button
                        onClick={() => {
                            setIsOpen(false)
                            setShowEditModal(true)
                        }}
                        className="w-full px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                    >
                        <Pencil className="w-4 h-4" />
                        Edit Customer
                    </button>
                    <button
                        onClick={() => {
                            setIsOpen(false)
                            handleDelete()
                        }}
                        className="w-full px-4 py-2.5 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                    >
                        <Trash2 className="w-4 h-4" />
                        Delete Customer
                    </button>
                </div>
            )}

            <EditCustomerModal
                customer={customer}
                isOpen={showEditModal}
                onClose={() => setShowEditModal(false)}
            />
        </div>
    )
}
