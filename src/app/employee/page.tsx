'use client';
import { useState, useMemo } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSearch,
  faEye,
  faEdit,
  faTrash,
  faPlus,
  faSortUp,
  faSortDown,
  faSort
} from "@fortawesome/free-solid-svg-icons";
import AddEmployee from "./components/AddEmployee";

interface Student {
  id: number;
  name: string;
  joinDate: string;
  subject: string;
  class: string;
  status: 'Full Time' | 'Part Time';
  action: string;
}

type SortField = 'name' | 'joinDate' | '';
type SortDirection = 'asc' | 'desc';

export default function StudentsTable() {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState<SortField>("");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [selectedTab, setSelectedTab] = useState<'assistants' | 'teachers' | 'cleaners'>('assistants');

  const studentsData: Student[] = [
    { id: 1, name: "Zain Septimus", joinDate: "Mar 15, 2020", subject: "English", class: "12th-A | 8th-C", status: "Full Time", action: "Manage" },
    { id: 2, name: "Stein Lee", joinDate: "Feb 15, 2020", subject: "Hindi", class: "8th-B | 12th-D", status: "Full Time", action: "Manage" },
    { id: 3, name: "Leo Cooper", joinDate: "Jan 10, 2020", subject: "Maths", class: "9th-A | 8th-C", status: "Full Time", action: "Manage" },
    { id: 4, name: "Emma Stroke", joinDate: "Dec 15, 2019", subject: "Science", class: "12th-A | 6th-C", status: "Full Time", action: "Manage" },
    { id: 5, name: "Sophia Robert", joinDate: "Dec 15, 2019", subject: "English, Social", class: "8th-B | 12th-D", status: "Part Time", action: "Manage" },
  ];

  const handleSort = (field: SortField) => {
    if (field === '') return;
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const getSortIcon = (field: SortField) => {
    if (sortField !== field)
      return <FontAwesomeIcon icon={faSort} className="text-text text-xs ml-1" />;
    return sortDirection === "asc"
      ? <FontAwesomeIcon icon={faSortUp} className="text-text ml-1" />
      : <FontAwesomeIcon icon={faSortDown} className="text-text ml-1" />;
  };

  const parseDate = (dateStr: string): Date => {
    const months: { [key: string]: number } = {
      'Jan': 0, 'Feb': 1, 'Mar': 2, 'Apr': 3, 'May': 4, 'Jun': 5,
      'Jul': 6, 'Aug': 7, 'Sep': 8, 'Oct': 9, 'Nov': 10, 'Dec': 11
    };
    const parts = dateStr.split(' ');
    return new Date(parseInt(parts[2]), months[parts[0]], parseInt(parts[1].replace(',', '')));
  };

  const filteredAndSortedStudents = useMemo(() => {
    let filtered = studentsData.filter(student =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.class.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (sortField) {
      filtered = [...filtered].sort((a, b) => {
        let aValue: any = a[sortField];
        let bValue: any = b[sortField];
        if (sortField === 'joinDate') {
          aValue = parseDate(a.joinDate);
          bValue = parseDate(b.joinDate);
        }
        if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return filtered;
  }, [studentsData, searchTerm, sortField, sortDirection]);

  return (
    <div className="min-h-screen bg-background text-text p-8">
      <div className="max-w-6xl mx-auto space-y-6">

        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold">My Staff</h1>
            <p className="text-text text-sm">Manage your teaching staff</p>
          </div>
          <AddEmployee />
        </div>

        {/* Search + Tabs */}
        <div className="flex flex-col md:flex-row gap-3">
          <div className="flex-1 relative">
            <FontAwesomeIcon icon={faSearch} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search staff..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-3 py-2 bg-background border border-border rounded-lg text-sm placeholder-gray-500 focus:outline-none focus:border-gray-500"
            />
          </div>

          <div className="flex gap-2">
            {['assistants', 'teachers', 'cleaners'].map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedTab(tab as any)}
                className={`px-4 py-2 rounded-lg text-sm border transition ${selectedTab === tab
                    ? 'bg-neutral-900 border-neutral-600 text-white font-medium '
                    : 'bg-neutral-700 border-neutral-800 text-gray-400 hover:border-neutral-600'
                  }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="border border-border rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-background ">
              <tr>
                {[
                  { label: 'Name', field: 'name' },
                  { label: 'Joined Date', field: 'joinDate' },
                  { label: 'Subject' },
                  { label: 'Class' },
                  { label: 'Type' },
                  { label: 'Action' }
                ].map((col, i) => (
                  <th key={i} className={`text-left px-4 py-3 font-medium ${col.field ? 'cursor-pointer select-none' : ''}`}>
                    {col.field ? (
                      <button onClick={() => handleSort(col.field as SortField)} className="flex items-center gap-1">
                        {col.label} {getSortIcon(col.field as SortField)}
                      </button>
                    ) : (
                      col.label
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredAndSortedStudents.map((student) => (
                <tr key={student.id} className="border-t border-border hover:bg-hover">
                  <td className="px-4 py-3 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-md bg-background flex items-center justify-center text-xs font-semibold">
                      {student.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    {student.name}
                  </td>
                  <td className="px-4 py-3 text-text">{student.joinDate}</td>
                  <td className="px-4 py-3 text-text">{student.subject}</td>
                  <td className="px-4 py-3 text-text">{student.class}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 text-xs rounded-md font-medium ${student.status === 'Full Time'
                        ? 'bg-emerald-500/50 text-text border border-emerald-500/30'
                        : 'bg-blue-500/50 text-text border border-blue-500/30'
                      }`}>{student.status}</span>
                  </td>
                  <td className="px-4 py-3 flex items-center gap-2">
                    <button className="p-1.5 hover:bg-hover rounded-md">
                      <FontAwesomeIcon icon={faEye} />
                    </button>
                    <button className="p-1.5 hover:bg-hover rounded-md">
                      <FontAwesomeIcon icon={faEdit} />
                    </button>
                    <button className="p-1.5 hover:bg-hover rounded-md">
                      <FontAwesomeIcon icon={faTrash} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="flex items-center justify-between px-4 py-3 border-t border-neutral-800 text-sm text-gray-400">
            <p className="border-border bg-emerald-200 px-2 py-1 rounded-md text-gray-700">
              Showing <span >{filteredAndSortedStudents.length}</span> of{" "}
              <span>{studentsData.length}</span> results
            </p>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 bg-neutral-900 rounded-md hover:bg-neutral-800">Prev</button>
              <button className="px-3 py-1.5 bg-neutral-800 text-white rounded-md">1</button>
              <button className="px-3 py-1.5 bg-neutral-900 rounded-md hover:bg-neutral-800">Next</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
