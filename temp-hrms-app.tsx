import React, { useState } from 'react';
import { User, Lock, Building, Users, Calendar, Clock, FileText, Bell, Home, Settings, LogOut, Check, X, ChevronRight, Plus, Search, ArrowLeft, Download, Upload, Camera, Phone, Mail, MapPin, Car, Coffee, Briefcase, Award, Star, TrendingUp, AlertCircle, Receipt, PiggyBank, Banknote, Send, Eye, EyeOff, Megaphone, Gift, CheckCircle } from 'lucide-react';

export default function SchepperHRMS() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [activePage, setActivePage] = useState(null);
  const [showModal, setShowModal] = useState(null);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [checkInTime, setCheckInTime] = useState(null);
  const [workStatus, setWorkStatus] = useState('office');

  // Demo Data
  const [employees] = useState([
    { id: 1, name: 'Rajesh Kumar', empId: 'SCH001', role: 'Production Manager', dept: 'Manufacturing', phone: '+91 98765 43210', email: 'rajesh@schepper.com', status: 'office', salary: 65000 },
    { id: 2, name: 'Priya Sharma', empId: 'SCH002', role: 'HR Executive', dept: 'HR', phone: '+91 98765 43211', email: 'priya@schepper.com', status: 'office', salary: 45000 },
    { id: 3, name: 'Amit Patel', empId: 'SCH003', role: 'Sales Executive', dept: 'Sales', phone: '+91 98765 43212', email: 'amit@schepper.com', status: 'travelling', salary: 40000 },
    { id: 4, name: 'Neha Singh', empId: 'SCH004', role: 'Accountant', dept: 'Finance', phone: '+91 98765 43213', email: 'neha@schepper.com', status: 'wfh', salary: 50000 },
    { id: 5, name: 'Vikram Joshi', empId: 'SCH005', role: 'Quality Inspector', dept: 'Quality', phone: '+91 98765 43214', email: 'vikram@schepper.com', status: 'leave', salary: 35000 },
  ]);

  const [pendingLeaves, setPendingLeaves] = useState([
    { id: 1, emp: 'Priya Sharma', type: 'Sick Leave', days: 1, date: '25 Jan', reason: 'Medical checkup' },
    { id: 2, emp: 'Amit Patel', type: 'Casual Leave', days: 2, date: '28-29 Jan', reason: 'Family function' },
  ]);

  const [pendingExpenses, setPendingExpenses] = useState([
    { id: 1, emp: 'Rajesh Kumar', category: 'Travel', amount: 5500, desc: 'Client visit - Surat' },
    { id: 2, emp: 'Amit Patel', category: 'Meals', amount: 1200, desc: 'Team lunch' },
  ]);

  const [myLeaves] = useState([
    { id: 1, type: 'Casual', from: '10 Jan', to: '10 Jan', status: 'approved', days: 1 },
    { id: 2, type: 'Sick', from: '5 Jan', to: '6 Jan', status: 'approved', days: 2 },
  ]);

  const leaveBalance = { casual: 8, sick: 5, earned: 12, comp: 2 };

  const statusColors = {
    office: 'bg-green-500',
    wfh: 'bg-blue-500',
    travelling: 'bg-purple-500',
    leave: 'bg-red-500',
  };

  const handleLogin = (type) => {
    setUserType(type);
    setIsLoggedIn(true);
    setActiveTab('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserType(null);
    setActiveTab('home');
    setActivePage(null);
  };

  const handleCheckIn = () => {
    setCheckInTime(new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
    setIsCheckedIn(true);
  };

  const approveLeave = (id) => setPendingLeaves(pendingLeaves.filter(l => l.id !== id));
  const approveExpense = (id) => setPendingExpenses(pendingExpenses.filter(e => e.id !== id));

  // ==================== LOGIN SCREEN ====================
  const LoginScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-orange-500 to-orange-600 flex flex-col">
      {/* Header */}
      <div className="pt-16 pb-8 text-center text-white">
        <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto shadow-xl mb-4">
          <span className="text-4xl font-bold text-orange-500">S</span>
        </div>
        <h1 className="text-2xl font-bold">Schepper Metal Ceilings</h1>
        <p className="text-orange-100 text-sm mt-1">HRMS Portal</p>
      </div>

      {/* Login Card */}
      <div className="flex-1 bg-white rounded-t-3xl p-6">
        <h2 className="text-xl font-bold text-gray-800 text-center mb-6">Welcome Back!</h2>
        
        {/* Demo Login Buttons */}
        <div className="space-y-4 mb-8">
          <button
            onClick={() => handleLogin('hr')}
            className="w-full p-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl flex items-center gap-4 shadow-lg hover:shadow-xl transition"
          >
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Users size={24} />
            </div>
            <div className="text-left">
              <p className="font-semibold">Login as HR Admin</p>
              <p className="text-orange-100 text-sm">Manage employees & approvals</p>
            </div>
            <ChevronRight size={20} className="ml-auto" />
          </button>

          <button
            onClick={() => handleLogin('employee')}
            className="w-full p-4 bg-gradient-to-r from-gray-700 to-gray-800 text-white rounded-2xl flex items-center gap-4 shadow-lg hover:shadow-xl transition"
          >
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <User size={24} />
            </div>
            <div className="text-left">
              <p className="font-semibold">Login as Employee</p>
              <p className="text-gray-300 text-sm">Apply leaves, expenses & more</p>
            </div>
            <ChevronRight size={20} className="ml-auto" />
          </button>
        </div>

        {/* Or Login With Credentials */}
        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200"></div></div>
          <div className="relative flex justify-center"><span className="px-4 bg-white text-sm text-gray-500">or login with credentials</span></div>
        </div>

        {/* Login Form */}
        <div className="space-y-4">
          <div className="relative">
            <User size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Employee ID / Email" className="w-full pl-12 pr-4 py-3 bg-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500" />
          </div>
          <div className="relative">
            <Lock size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type={showPassword ? 'text' : 'password'} placeholder="Password" className="w-full pl-12 pr-12 py-3 bg-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500" />
            <button onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          <button className="w-full py-3 bg-orange-500 text-white rounded-xl font-semibold">Login</button>
          <p className="text-center text-sm text-gray-500">Forgot Password? <span className="text-orange-500 font-medium">Reset</span></p>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-400 mt-8">© 2025 Schepper Metal Ceilings Pvt Ltd</p>
      </div>
    </div>
  );

  // ==================== HR ADMIN SCREENS ====================
  const HRDashboard = () => (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-4 pb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
              <span className="text-xl font-bold text-orange-500">S</span>
            </div>
            <div className="text-white">
              <p className="font-bold">Schepper HRMS</p>
              <p className="text-orange-100 text-xs">HR Admin</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 bg-white/20 rounded-xl relative">
              <Bell size={20} className="text-white" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">{pendingLeaves.length + pendingExpenses.length}</span>
            </button>
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center text-white font-bold">HR</div>
          </div>
        </div>
        <h2 className="text-white text-xl font-bold">Good Morning, Admin 👋</h2>
        <p className="text-orange-100 text-sm">{pendingLeaves.length + pendingExpenses.length} pending approvals</p>
      </div>

      {/* Stats */}
      <div className="px-4 -mt-4">
        <div className="bg-white rounded-2xl shadow-lg p-4">
          <div className="grid grid-cols-4 gap-2 text-center">
            {[
              { label: 'Total', value: employees.length, color: 'text-gray-600' },
              { label: 'Office', value: employees.filter(e => e.status === 'office').length, color: 'text-green-600' },
              { label: 'WFH', value: employees.filter(e => e.status === 'wfh').length, color: 'text-blue-600' },
              { label: 'Leave', value: employees.filter(e => e.status === 'leave').length, color: 'text-red-600' },
            ].map((s, i) => (
              <div key={i}>
                <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
                <p className="text-xs text-gray-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-4 mt-6">
        <h3 className="font-semibold text-gray-800 mb-3">Quick Actions</h3>
        <div className="grid grid-cols-4 gap-3">
          {[
            { icon: Plus, label: 'Add Employee', color: 'bg-orange-500' },
            { icon: Megaphone, label: 'Circular', color: 'bg-blue-500' },
            { icon: FileText, label: 'Reports', color: 'bg-green-500' },
            { icon: Settings, label: 'Settings', color: 'bg-gray-500' },
          ].map((item, i) => (
            <button key={i} className="flex flex-col items-center">
              <div className={`w-12 h-12 ${item.color} rounded-2xl flex items-center justify-center text-white shadow-lg mb-1`}>
                <item.icon size={22} />
              </div>
              <span className="text-xs text-gray-600">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Pending Approvals */}
      <div className="px-4 mt-6">
        <h3 className="font-semibold text-gray-800 mb-3">Pending Leave Approvals</h3>
        {pendingLeaves.length === 0 ? (
          <div className="bg-green-50 rounded-xl p-4 text-center">
            <CheckCircle size={32} className="text-green-500 mx-auto mb-2" />
            <p className="text-green-600 font-medium">All caught up!</p>
          </div>
        ) : (
          pendingLeaves.map(leave => (
            <div key={leave.id} className="bg-white rounded-xl shadow p-4 mb-3">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="font-semibold text-gray-800">{leave.emp}</p>
                  <p className="text-sm text-gray-500">{leave.type} • {leave.days} day(s)</p>
                  <p className="text-xs text-gray-400">{leave.date} • {leave.reason}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => approveLeave(leave.id)} className="flex-1 py-2 bg-green-500 text-white rounded-xl font-medium flex items-center justify-center gap-1">
                  <Check size={18} /> Approve
                </button>
                <button onClick={() => approveLeave(leave.id)} className="flex-1 py-2 bg-gray-100 text-gray-700 rounded-xl font-medium flex items-center justify-center gap-1">
                  <X size={18} /> Reject
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pending Expenses */}
      <div className="px-4 mt-4">
        <h3 className="font-semibold text-gray-800 mb-3">Pending Expense Claims</h3>
        {pendingExpenses.length === 0 ? (
          <div className="bg-green-50 rounded-xl p-4 text-center">
            <CheckCircle size={32} className="text-green-500 mx-auto mb-2" />
            <p className="text-green-600 font-medium">No pending expenses</p>
          </div>
        ) : (
          pendingExpenses.map(exp => (
            <div key={exp.id} className="bg-white rounded-xl shadow p-4 mb-3">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="font-semibold text-gray-800">{exp.emp}</p>
                  <p className="text-lg font-bold text-orange-600">₹{exp.amount.toLocaleString()}</p>
                  <p className="text-sm text-gray-500">{exp.category} • {exp.desc}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => approveExpense(exp.id)} className="flex-1 py-2 bg-green-500 text-white rounded-xl font-medium">Approve</button>
                <button onClick={() => approveExpense(exp.id)} className="flex-1 py-2 bg-gray-100 text-gray-700 rounded-xl font-medium">Reject</button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Payroll Card */}
      <div className="px-4 mt-4 mb-4">
        <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl p-4 text-white">
          <p className="text-gray-400 text-sm">Monthly Payroll</p>
          <p className="text-2xl font-bold mt-1">₹{employees.reduce((s, e) => s + e.salary, 0).toLocaleString()}</p>
          <div className="flex items-center justify-between mt-3">
            <p className="text-gray-400 text-sm">{employees.length} employees</p>
            <button className="px-4 py-2 bg-orange-500 rounded-xl font-medium text-sm">Run Payroll</button>
          </div>
        </div>
      </div>
    </div>
  );

  const HREmployees = () => (
    <div className="pb-20">
      <div className="bg-white p-4 sticky top-0 z-10 border-b">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-xl font-bold text-gray-800">Employees</h1>
          <button className="p-2 bg-orange-500 rounded-xl"><Plus size={20} className="text-white" /></button>
        </div>
        <div className="relative">
          <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search employees..." className="w-full pl-10 pr-4 py-2.5 bg-gray-100 rounded-xl" />
        </div>
      </div>

      <div className="p-4 space-y-3">
        {employees.map(emp => (
          <button key={emp.id} onClick={() => setSelectedEmployee(emp)} className="w-full bg-white rounded-xl shadow p-4 flex items-center gap-3 text-left">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl flex items-center justify-center text-white font-bold">
              {emp.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <p className="font-semibold text-gray-800">{emp.name}</p>
                <span className={`w-2 h-2 rounded-full ${statusColors[emp.status]}`}></span>
              </div>
              <p className="text-sm text-gray-500">{emp.role}</p>
              <p className="text-xs text-gray-400">{emp.empId} • {emp.dept}</p>
            </div>
            <ChevronRight size={20} className="text-gray-400" />
          </button>
        ))}
      </div>
    </div>
  );

  const EmployeeDetail = () => (
    <div className="pb-20">
      <div className="bg-white p-4 border-b flex items-center gap-3">
        <button onClick={() => setSelectedEmployee(null)} className="p-2 hover:bg-gray-100 rounded-xl"><ArrowLeft size={22} /></button>
        <h1 className="text-lg font-bold text-gray-800">Employee Profile</h1>
      </div>

      <div className="p-4">
        <div className="bg-white rounded-2xl shadow p-6 text-center mb-4">
          <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold mx-auto">
            {selectedEmployee.name.split(' ').map(n => n[0]).join('')}
          </div>
          <h2 className="text-xl font-bold text-gray-800 mt-4">{selectedEmployee.name}</h2>
          <p className="text-gray-500">{selectedEmployee.role}</p>
          <p className="text-sm text-gray-400">{selectedEmployee.empId} • {selectedEmployee.dept}</p>
          <div className="flex justify-center gap-3 mt-4">
            <button className="p-3 bg-orange-50 rounded-xl"><Phone size={20} className="text-orange-600" /></button>
            <button className="p-3 bg-orange-50 rounded-xl"><Mail size={20} className="text-orange-600" /></button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-4 mb-4">
          <h3 className="font-semibold text-gray-800 mb-3">Contact Info</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-gray-500">Phone</span><span>{selectedEmployee.phone}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Email</span><span>{selectedEmployee.email}</span></div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-4">
          <h3 className="font-semibold text-gray-800 mb-3">Salary</h3>
          <p className="text-2xl font-bold text-orange-600">₹{selectedEmployee.salary.toLocaleString()}</p>
          <p className="text-sm text-gray-500">Monthly CTC</p>
        </div>
      </div>
    </div>
  );

  // ==================== EMPLOYEE SCREENS ====================
  const EmpDashboard = () => (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-4 pb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
              <span className="text-xl font-bold text-orange-500">S</span>
            </div>
            <div className="text-white">
              <p className="font-bold">Schepper HRMS</p>
              <p className="text-orange-100 text-xs">Employee</p>
            </div>
          </div>
          <button className="p-2 bg-white/20 rounded-xl"><Bell size={20} className="text-white" /></button>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center text-white text-xl font-bold">RK</div>
          <div className="text-white">
            <h2 className="text-xl font-bold">Rajesh Kumar</h2>
            <p className="text-orange-100 text-sm">SCH001 • Production Manager</p>
          </div>
        </div>
      </div>

      {/* Check In Card */}
      <div className="px-4 -mt-4">
        <div className="bg-white rounded-2xl shadow-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-gray-500">Working Status</p>
            <div className="flex gap-1">
              {[
                { id: 'office', icon: Building, label: 'Office' },
                { id: 'wfh', icon: Home, label: 'WFH' },
                { id: 'travelling', icon: Car, label: 'Travel' },
              ].map(s => (
                <button key={s.id} onClick={() => setWorkStatus(s.id)} className={`px-2 py-1 rounded-lg text-xs ${workStatus === s.id ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-600'}`}>
                  {s.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-400">Check In</p>
              <p className="text-xl font-bold text-gray-800">{checkInTime || '--:--'}</p>
            </div>
            <button
              onClick={handleCheckIn}
              disabled={isCheckedIn}
              className={`px-6 py-3 rounded-xl font-semibold text-white ${isCheckedIn ? 'bg-green-500' : 'bg-orange-500'}`}
            >
              {isCheckedIn ? '✓ Checked In' : 'Check In'}
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-4 mt-6">
        <h3 className="font-semibold text-gray-800 mb-3">Quick Apply</h3>
        <div className="grid grid-cols-4 gap-3">
          {[
            { icon: Calendar, label: 'Leave', color: 'bg-green-500', modal: 'leave' },
            { icon: Receipt, label: 'Expense', color: 'bg-orange-500', modal: 'expense' },
            { icon: PiggyBank, label: 'Loan', color: 'bg-blue-500', modal: 'loan' },
            { icon: Banknote, label: 'Advance', color: 'bg-purple-500', modal: 'advance' },
          ].map((item, i) => (
            <button key={i} onClick={() => setShowModal(item.modal)} className="flex flex-col items-center">
              <div className={`w-12 h-12 ${item.color} rounded-2xl flex items-center justify-center text-white shadow-lg mb-1`}>
                <item.icon size={22} />
              </div>
              <span className="text-xs text-gray-600">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Leave Balance */}
      <div className="px-4 mt-6">
        <h3 className="font-semibold text-gray-800 mb-3">Leave Balance</h3>
        <div className="grid grid-cols-4 gap-2">
          {[
            { type: 'CL', value: leaveBalance.casual, color: 'bg-blue-100 text-blue-600' },
            { type: 'SL', value: leaveBalance.sick, color: 'bg-red-100 text-red-600' },
            { type: 'EL', value: leaveBalance.earned, color: 'bg-green-100 text-green-600' },
            { type: 'CO', value: leaveBalance.comp, color: 'bg-purple-100 text-purple-600' },
          ].map((item, i) => (
            <div key={i} className={`${item.color} rounded-xl p-3 text-center`}>
              <p className="text-2xl font-bold">{item.value}</p>
              <p className="text-xs font-medium">{item.type}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Leaves */}
      <div className="px-4 mt-6">
        <h3 className="font-semibold text-gray-800 mb-3">My Recent Leaves</h3>
        {myLeaves.map(leave => (
          <div key={leave.id} className="bg-white rounded-xl shadow p-4 mb-3 flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-800">{leave.type} Leave</p>
              <p className="text-sm text-gray-500">{leave.from} - {leave.to} • {leave.days} day(s)</p>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${leave.status === 'approved' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'}`}>
              {leave.status}
            </span>
          </div>
        ))}
      </div>

      {/* Salary Card */}
      <div className="px-4 mt-4 mb-4">
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-4 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm">Last Salary</p>
              <p className="text-2xl font-bold mt-1">₹58,000</p>
              <p className="text-orange-200 text-sm">December 2024</p>
            </div>
            <button onClick={() => setActivePage('payslip')} className="px-4 py-2 bg-white text-orange-600 rounded-xl font-semibold text-sm">
              View Payslip
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const PayslipPage = () => (
    <div className="pb-20">
      <div className="bg-white p-4 border-b flex items-center gap-3">
        <button onClick={() => setActivePage(null)} className="p-2 hover:bg-gray-100 rounded-xl"><ArrowLeft size={22} /></button>
        <h1 className="text-lg font-bold text-gray-800">December 2024 Payslip</h1>
      </div>

      <div className="p-4">
        <div className="bg-white rounded-2xl shadow p-5">
          <div className="text-center border-b pb-4 mb-4">
            <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center text-white font-bold mx-auto mb-2">S</div>
            <h2 className="font-bold text-gray-800">Schepper Metal Ceilings Pvt Ltd</h2>
            <p className="text-sm text-gray-500">Payslip - December 2024</p>
          </div>

          <div className="mb-4">
            <h3 className="font-semibold text-green-600 mb-2">Earnings</h3>
            <div className="space-y-2 text-sm">
              {[['Basic', 35000], ['HRA', 14000], ['DA', 7000], ['Conveyance', 3000], ['Medical', 2500], ['Special', 3500]].map(([k, v]) => (
                <div key={k} className="flex justify-between"><span className="text-gray-500">{k}</span><span>₹{v.toLocaleString()}</span></div>
              ))}
              <div className="flex justify-between font-semibold pt-2 border-t text-green-600"><span>Gross</span><span>₹65,000</span></div>
            </div>
          </div>

          <div className="mb-4">
            <h3 className="font-semibold text-red-600 mb-2">Deductions</h3>
            <div className="space-y-2 text-sm">
              {[['PF', 4200], ['PT', 200], ['TDS', 2500], ['LWF', 100]].map(([k, v]) => (
                <div key={k} className="flex justify-between"><span className="text-gray-500">{k}</span><span>₹{v.toLocaleString()}</span></div>
              ))}
              <div className="flex justify-between font-semibold pt-2 border-t text-red-600"><span>Total</span><span>₹7,000</span></div>
            </div>
          </div>

          <div className="bg-orange-50 rounded-xl p-4">
            <div className="flex justify-between items-center">
              <span className="font-semibold text-gray-800">Net Salary</span>
              <span className="text-2xl font-bold text-orange-600">₹58,000</span>
            </div>
          </div>

          <button className="w-full mt-4 py-3 bg-orange-500 text-white rounded-xl font-semibold flex items-center justify-center gap-2">
            <Download size={20} /> Download Payslip
          </button>
        </div>
      </div>
    </div>
  );

  // ==================== MODALS ====================
  const LeaveModal = () => (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
      <div className="bg-white w-full rounded-t-3xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">Apply Leave</h2>
          <button onClick={() => setShowModal(null)} className="p-2 bg-gray-100 rounded-full"><X size={20} /></button>
        </div>
        <div className="space-y-4">
          <select className="w-full p-3 border rounded-xl">
            <option>Casual Leave (8 left)</option>
            <option>Sick Leave (5 left)</option>
            <option>Earned Leave (12 left)</option>
          </select>
          <div className="grid grid-cols-2 gap-4">
            <input type="date" className="p-3 border rounded-xl" placeholder="From" />
            <input type="date" className="p-3 border rounded-xl" placeholder="To" />
          </div>
          <textarea className="w-full p-3 border rounded-xl" rows={2} placeholder="Reason..." />
          <button onClick={() => setShowModal(null)} className="w-full py-3 bg-orange-500 text-white rounded-xl font-semibold">Submit</button>
        </div>
      </div>
    </div>
  );

  const ExpenseModal = () => (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
      <div className="bg-white w-full rounded-t-3xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">Submit Expense</h2>
          <button onClick={() => setShowModal(null)} className="p-2 bg-gray-100 rounded-full"><X size={20} /></button>
        </div>
        <div className="space-y-4">
          <select className="w-full p-3 border rounded-xl">
            <option>Travel</option>
            <option>Meals</option>
            <option>Accommodation</option>
            <option>Other</option>
          </select>
          <input type="number" className="w-full p-3 border rounded-xl" placeholder="Amount (₹)" />
          <input type="date" className="w-full p-3 border rounded-xl" />
          <textarea className="w-full p-3 border rounded-xl" rows={2} placeholder="Description..." />
          <button className="w-full p-3 border-2 border-dashed rounded-xl text-gray-500 flex items-center justify-center gap-2">
            <Upload size={20} /> Upload Receipt
          </button>
          <button onClick={() => setShowModal(null)} className="w-full py-3 bg-orange-500 text-white rounded-xl font-semibold">Submit</button>
        </div>
      </div>
    </div>
  );

  const LoanModal = () => (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
      <div className="bg-white w-full rounded-t-3xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">Apply Loan</h2>
          <button onClick={() => setShowModal(null)} className="p-2 bg-gray-100 rounded-full"><X size={20} /></button>
        </div>
        <div className="space-y-4">
          <select className="w-full p-3 border rounded-xl">
            <option>Personal Loan</option>
            <option>Emergency Loan</option>
            <option>Medical Loan</option>
          </select>
          <input type="number" className="w-full p-3 border rounded-xl" placeholder="Amount (₹)" />
          <select className="w-full p-3 border rounded-xl">
            <option>6 Months EMI</option>
            <option>12 Months EMI</option>
            <option>18 Months EMI</option>
          </select>
          <textarea className="w-full p-3 border rounded-xl" rows={2} placeholder="Reason..." />
          <button onClick={() => setShowModal(null)} className="w-full py-3 bg-orange-500 text-white rounded-xl font-semibold">Apply</button>
        </div>
      </div>
    </div>
  );

  const AdvanceModal = () => (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
      <div className="bg-white w-full rounded-t-3xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">Salary Advance</h2>
          <button onClick={() => setShowModal(null)} className="p-2 bg-gray-100 rounded-full"><X size={20} /></button>
        </div>
        <div className="space-y-4">
          <div className="bg-blue-50 p-3 rounded-xl text-sm text-blue-800">
            Max advance: ₹32,500 (50% of salary)
          </div>
          <input type="number" className="w-full p-3 border rounded-xl" placeholder="Amount (₹)" />
          <select className="w-full p-3 border rounded-xl">
            <option>Deduct from next salary</option>
            <option>Split in 2 months</option>
          </select>
          <textarea className="w-full p-3 border rounded-xl" rows={2} placeholder="Reason..." />
          <button onClick={() => setShowModal(null)} className="w-full py-3 bg-orange-500 text-white rounded-xl font-semibold">Request</button>
        </div>
      </div>
    </div>
  );

  // ==================== BOTTOM NAV ====================
  const BottomNav = () => (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg z-10">
      <div className="flex justify-around py-2">
        {userType === 'hr' ? (
          <>
            {[
              { id: 'home', icon: Home, label: 'Home' },
              { id: 'employees', icon: Users, label: 'Employees' },
              { id: 'reports', icon: FileText, label: 'Reports' },
              { id: 'settings', icon: Settings, label: 'Settings' },
            ].map(item => (
              <button key={item.id} onClick={() => { setActiveTab(item.id); setSelectedEmployee(null); }} className={`flex flex-col items-center py-2 px-3 ${activeTab === item.id ? 'text-orange-600' : 'text-gray-400'}`}>
                <item.icon size={22} />
                <span className="text-xs mt-1">{item.label}</span>
              </button>
            ))}
          </>
        ) : (
          <>
            {[
              { id: 'home', icon: Home, label: 'Home' },
              { id: 'attendance', icon: Clock, label: 'Attendance' },
              { id: 'payslip', icon: FileText, label: 'Payslip' },
              { id: 'profile', icon: User, label: 'Profile' },
            ].map(item => (
              <button key={item.id} onClick={() => { setActiveTab(item.id); setActivePage(item.id === 'payslip' ? 'payslip' : null); }} className={`flex flex-col items-center py-2 px-3 ${activeTab === item.id ? 'text-orange-600' : 'text-gray-400'}`}>
                <item.icon size={22} />
                <span className="text-xs mt-1">{item.label}</span>
              </button>
            ))}
          </>
        )}
        <button onClick={handleLogout} className="flex flex-col items-center py-2 px-3 text-red-500">
          <LogOut size={22} />
          <span className="text-xs mt-1">Logout</span>
        </button>
      </div>
    </div>
  );

  // ==================== RENDER ====================
  if (!isLoggedIn) return <LoginScreen />;

  const renderContent = () => {
    if (userType === 'hr') {
      if (selectedEmployee) return <EmployeeDetail />;
      if (activeTab === 'employees') return <HREmployees />;
      return <HRDashboard />;
    } else {
      if (activePage === 'payslip') return <PayslipPage />;
      return <EmpDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto">
      {renderContent()}
      <BottomNav />
      {showModal === 'leave' && <LeaveModal />}
      {showModal === 'expense' && <ExpenseModal />}
      {showModal === 'loan' && <LoanModal />}
      {showModal === 'advance' && <AdvanceModal />}
    </div>
  );
}
