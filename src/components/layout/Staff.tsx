"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Trash2, ArrowUpDown, ChevronLeft, ChevronRight, MinusSquare, PenIcon, } from 'lucide-react';
import TableHeaders from './TableHeaders';
import AddStaffModal from './AddStaffModal';

const StaffList = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [staffs, setStaffs] = useState([
        {
            name: "Dr. Sarah Johnson",
            staffId: "HC-2401-D",
            designation: "Cardiologist",
            department: "Cardiology",
            appointmentDate: "12/03/2020",
            phone: "+234 803 567 8901",
            address: "45 Marina Road, VI, Lagos",
            status: "Active"
        },
        {
            name: "Nurse Adewale Okonkwo",
            staffId: "HC-2387-N",
            designation: "Senior Nurse",
            department: "Emergency",
            appointmentDate: "18/07/2019",
            phone: "+234 810 234 5678",
            address: "12 Ademola Street, Ikeja, Lagos",
            status: "Active"
        },
        {
            name: "Dr. Fatima Abdullahi",
            staffId: "HC-2405-D",
            designation: "Pediatrician",
            department: "Pediatrics",
            appointmentDate: "05/01/2021",
            phone: "+234 816 789 0123",
            address: "78 Ahmadu Bello Way, Abuja",
            status: "Active"
        },
        {
            name: "Lab Tech. Michael Chen",
            staffId: "HC-2392-L",
            designation: "Lab Technician",
            department: "Laboratory",
            appointmentDate: "22/09/2020",
            phone: "+234 807 456 7890",
            address: "33 Trans Amadi, PH",
            status: "Active"
        },
        {
            name: "Dr. Chioma Nwosu",
            staffId: "HC-2398-D",
            designation: "Surgeon",
            department: "Surgery",
            appointmentDate: "14/11/2018",
            phone: "+234 813 901 2345",
            address: "56 Owerri Road, Aba",
            status: "On Leave"
        },
        {
            name: "Pharmacist Ibrahim Musa",
            staffId: "HC-2403-P",
            designation: "Chief Pharmacist",
            department: "Pharmacy",
            appointmentDate: "30/06/2021",
            phone: "+234 805 678 9012",
            address: "91 Independence Ave, Kaduna",
            status: "Active"
        },
        {
            name: "Nurse Grace Okafor",
            staffId: "HC-2389-N",
            designation: "Registered Nurse",
            department: "ICU",
            appointmentDate: "08/04/2019",
            phone: "+234 818 345 6789",
            address: "22 Hospital Road, Enugu",
            status: "Active"
        },
        {
            name: "Dr. Oluwaseun Bakare",
            staffId: "HC-2410-D",
            designation: "Neurologist",
            department: "Neurology",
            appointmentDate: "19/02/2022",
            phone: "+234 809 012 3456",
            address: "15 Allen Avenue, Ikeja, Lagos",
            status: "Active"
        },
        {
            name: "Radiologist Amina Hassan",
            staffId: "HC-2395-R",
            designation: "Radiologist",
            department: "Radiology",
            appointmentDate: "27/08/2020",
            phone: "+234 814 567 8901",
            address: "67 Zaria Road, Kano",
            status: "Active"
        },
        {
            name: "Dr. Emeka Okoro",
            staffId: "HC-2402-D",
            designation: "Orthopedic Surgeon",
            department: "Orthopedics",
            appointmentDate: "11/12/2020",
            phone: "+234 806 234 5678",
            address: "39 Azikiwe Road, Owerri",
            status: "Active"
        }
    ]);

    // Handle form submission
    const handleAddStaff = (staffData: {
        fullName: string;
        staffId: string;
        mobileNumber: string;
        emailAddress: string;
        address: string;
        designation: string;
        dateOfAppointment: string;
    }) => {
        const newStaff = {
            name: staffData.fullName,
            staffId: staffData.staffId,
            designation: staffData.designation,
            department: staffData.designation, // Using designation as department for now
            appointmentDate: staffData.dateOfAppointment,
            phone: staffData.mobileNumber,
            address: staffData.address,
            status: "Active"
        };
        setStaffs([...staffs, newStaff]);
        console.log('New staff added:', newStaff);
    };

    // Animation Variants
    const containerVars = {
        initial: { opacity: 0 },
        animate: { opacity: 1, transition: { staggerChildren: 0.05 } }
    };

    const rowVars = {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 }
    };

    return (
        <>
            <TableHeaders
                title="Staff Management"
                searchPlaceholder="Search staff..."
                onSearch={(value) => console.log(value)}
                buttonLabel="Add New Staff"
                onButtonClick={() => setIsModalOpen(true)}
            />
            <div className="w-full bg-white rounded-xl border border-slate-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        {/* Table Header */}
                        <thead className="bg-slate-50 border-b border-slate-200">
                            <tr className="text-slate-500 text-sm font-medium">
                                <th className="p-4 w-12"><MinusSquare size={18} className="text-primary bg-primary/10 rounded" /></th>
                                <th className="p-4 cursor-pointer hover:text-slate-800 transition-colors">
                                    <div className="flex items-center gap-2">Staff Name <ArrowUpDown size={14} /></div>
                                </th>
                                <th className="p-4">Designation</th>
                                <th className="p-4">Department</th>
                                <th className="p-4">Appointment Date</th>
                                <th className="p-4">Phone Number</th>
                                <th className="p-4">Address</th>
                                <th className="p-4 text-center">Actions</th>
                            </tr>
                        </thead>

                        {/* Table Body */}
                        <motion.tbody
                            variants={containerVars}
                            initial="initial"
                            animate="animate"
                        >
                            {staffs.map((item, idx) => {
                                // Generate gradient colors based on index for visual variety
                                const gradients = [
                                    'from-blue-500 to-indigo-600',
                                    'from-purple-500 to-pink-600',
                                    'from-green-500 to-teal-600',
                                    'from-orange-500 to-red-600',
                                    'from-cyan-500 to-blue-600',
                                    'from-violet-500 to-purple-600',
                                    'from-emerald-500 to-green-600',
                                    'from-rose-500 to-pink-600',
                                    'from-amber-500 to-orange-600',
                                    'from-sky-500 to-cyan-600'
                                ];
                                const gradient = gradients[idx % gradients.length];

                                return (
                                    <motion.tr
                                        key={idx}
                                        variants={rowVars}
                                        whileHover={{ backgroundColor: "#f8fafc" }}
                                        className="border-b border-slate-100 last:border-0 transition-colors group"
                                    >
                                        <td className="p-4">
                                            <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary" />
                                        </td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <div className={`w-10 h-10 rounded-full bg-linear-to-br ${gradient} flex items-center justify-center text-white font-bold text-xs shadow-sm`}>
                                                    {item.name.split(' ').map(n => n[0]).join('')}
                                                </div>
                                                <div>
                                                    <p className="font-semibold text-slate-800 text-sm">{item.name}</p>
                                                    <p className="text-xs text-slate-400">{item.staffId}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-4 text-sm text-slate-600">{item.designation}</td>
                                        <td className="p-4 text-sm text-slate-600">
                                            <span className="px-2 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-medium">
                                                {item.department}
                                            </span>
                                        </td>
                                        <td className="p-4 text-sm text-slate-600">{item.appointmentDate}</td>
                                        <td className="p-4 text-sm text-slate-600">{item.phone}</td>
                                        <td className="p-4 text-sm text-slate-600">{item.address}</td>

                                        <td className="p-4 text-center">
                                            <button className="p-2 text-slate-400 hover:text-primary hover:bg-teal-50 rounded-lg transition-all">
                                                <PenIcon size={18} />
                                            </button>
                                            <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all">

                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </motion.tr>
                                );
                            })}
                        </motion.tbody>
                    </table>
                </div>

                {/* Pagination Footer */}
                <div className="p-4 flex flex-col md:flex-row items-center justify-between border-t border-slate-100 gap-4">
                    <button className="px-4 py-2 text-sm font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-2">
                        <ChevronLeft size={16} /> Previous
                    </button>
                    <p className="text-sm text-slate-500 font-medium italic">Page 1 of 10</p>
                    <button className="px-4 py-2 text-sm font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-2">
                        Next <ChevronRight size={16} />
                    </button>
                </div>
            </div>

            {/* Add Staff Modal */}
            <AddStaffModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={handleAddStaff}
            />
        </>
    );
};

export default StaffList;