import React, { useState, useEffect, useReducer, useContext, useRef, useCallback, useMemo, createContext } from 'react';
import {
  Home, FileText, Search, Phone, BarChart3, Settings, Bell, User, LogOut, Menu, X, Plus, Edit3, Trash2,
  ChevronRight, ChevronLeft, ChevronDown, ChevronUp, Eye, EyeOff, MapPin, Clock, Calendar, Star,
  TrendingUp, TrendingDown, Filter, Download, Upload, Check, AlertCircle, AlertTriangle, Info,
  ArrowRight, ArrowLeft, ArrowUp, ArrowDown, RefreshCw, Copy, Share2, Printer, Mail, MessageSquare,
  PhoneCall, Video, Globe, Building, Users, Shield, Key, Database, Activity, Target, Award, Zap,
  FileCheck, FilePlus, FileSearch, Clipboard, ClipboardCheck, ClipboardList, Hash, DollarSign,
  Percent, Package, Layers, Grid, List, MoreHorizontal, MoreVertical, ExternalLink, Lock, Unlock,
  Send, CheckCircle, XCircle, MinusCircle, PauseCircle, PlayCircle, Navigation, Crosshair, Wifi
} from 'lucide-react';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer, FunnelChart, Funnel, LabelList, AreaChart, Area
} from 'recharts';

// ==================== CONSTANTS ====================
const COLORS = {
  brand: '#E67817', brandDark: '#C45F0A', brandLight: '#FFF3E8',
  grayDark: '#1F2937', grayMid: '#6B7280', grayLight: '#F3F4F6', grayBorder: '#E5E7EB',
  white: '#FFFFFF', success: '#10B981', warning: '#F59E0B', danger: '#EF4444', info: '#3B82F6'
};

const CHART_COLORS = ['#E67817', '#C45F0A', '#F59E0B', '#10B981', '#3B82F6', '#8B5CF6', '#EC4899', '#6366F1'];

const ROLES = {
  SUPER_ADMIN: 'SUPER_ADMIN', ADMIN: 'ADMIN', MANAGER: 'MANAGER',
  SALES_EXEC: 'SALES_EXEC', VIEWER: 'VIEWER'
};

const LEAD_STAGES = [
  'New Lead', 'Initial Contact', 'Site Visit Planned', 'Site Visit Done',
  'Spec Discussion', 'Budget Discussion', 'Quote Requested', 'Follow-up Active',
  'Converted', 'Won', 'Lost', 'Cold', 'On Hold'
];

const INQUIRY_STAGES = [
  'Under Discussion', 'Site Visit Done', 'Sample Stage', 'Spec Finalized',
  'Quotation in Progress', 'Quotation Sent', 'Negotiation', 'Order Expected',
  'Won', 'Lost', 'On Hold'
];

const QUOTATION_STATUSES = [
  'Draft', 'Pending Approval', 'Changes Requested', 'Approved',
  'Shared with Client', 'Under Negotiation', 'Revised', 'Won', 'Lost'
];

const PROJECT_CATEGORIES = [
  'Corporate Office', 'Residential Township', 'Government Building', 'Hospital/Healthcare',
  'Educational Institution', 'Hospitality/Hotel', 'Retail/Mall', 'Industrial',
  'Airport/Metro/Railway', 'IT Park', 'Warehouse', 'Mixed Use', 'Other'
];

const PRODUCT_OPTIONS = [
  'Metal Ceiling (GI)', 'Metal Ceiling (Aluminium)', 'Exterior Cladding (GI)',
  'Exterior Cladding (Aluminium)', 'Facade System', 'Open Cell Ceiling',
  'Clip-In Tile System', 'Lay-In Tile System', 'Baffle/Linear System', 'Tube Baffle',
  'Custom/Special Product'
];

const LEAD_SOURCES = [
  'Architect Reference', 'Interior Designer', 'Builder/Developer', 'Direct Client Visit',
  'Cold Call', 'WhatsApp Inquiry', 'Website/Online', 'Exhibition/Trade Show',
  'Employee Referral', 'Broker/Agent', 'Dealer/Distributor', 'Existing Client Referral',
  'Tender/Government', 'LinkedIn', 'Other'
];

const LOSS_REASONS = [
  'Budget Constraint', 'Competitor Won', 'Project Cancelled/On Hold', 'No Response',
  'Wrong Product Fit', 'Client went Direct', 'Spec Not Met', 'Price Too High',
  'Timeline Mismatch', 'Other'
];

const DESIGNATIONS = [
  'Owner/Director/MD', 'CEO/COO/CFO', 'Architect', 'Interior Designer', 'Site Engineer',
  'Project Manager', 'Purchase Manager', 'Admin', 'Consultant', 'Contractor', 'Other'
];

const FOLLOWUP_METHODS = [
  'Phone Call', 'WhatsApp Message', 'In-Person Meeting', 'Video Call (Teams/Zoom)', 'Email', 'Site Visit'
];

const FOLLOWUP_OUTCOMES = [
  'Positive Progress', 'No Change', 'Client Requested More Time', 'Sample/Brochure Requested',
  'Drawing Shared', 'Quote Requested', 'Site Visit Scheduled', 'Decision Maker Not Available',
  'Client Unresponsive', 'Competitor Comparison in Progress'
];

const COMPETITORS = [
  'Hunter Douglas', 'Armstrong', 'Rockfon', 'Boral', 'USG', 'Gyproc', 'Supersil', 'Local Fabricator', 'Other'
];

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat',
  'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh',
  'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh',
  'Uttarakhand', 'West Bengal', 'Andaman and Nicobar Islands', 'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Jammu and Kashmir',
  'Ladakh', 'Lakshadweep', 'Puducherry'
];

const STATE_CITIES = {
  'Gujarat': ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Gandhinagar', 'Bhavnagar', 'Jamnagar', 'Junagadh', 'Anand', 'Navsari', 'Morbi', 'Mehsana', 'Other'],
  'Maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Thane', 'Nashik', 'Aurangabad', 'Navi Mumbai', 'Solapur', 'Kolhapur', 'Other'],
  'Telangana': ['Hyderabad', 'Warangal', 'Nizamabad', 'Karimnagar', 'Khammam', 'Other'],
  'Karnataka': ['Bengaluru', 'Mysuru', 'Mangalore', 'Hubli', 'Belgaum', 'Other'],
  'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Other'],
  'Delhi': ['New Delhi', 'Central Delhi', 'South Delhi', 'North Delhi', 'East Delhi', 'West Delhi', 'Other'],
  'Rajasthan': ['Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Ajmer', 'Bikaner', 'Other'],
  'Uttar Pradesh': ['Lucknow', 'Noida', 'Ghaziabad', 'Kanpur', 'Agra', 'Varanasi', 'Meerut', 'Other'],
  'Madhya Pradesh': ['Bhopal', 'Indore', 'Jabalpur', 'Gwalior', 'Other'],
  'West Bengal': ['Kolkata', 'Howrah', 'Durgapur', 'Siliguri', 'Other'],
  'Kerala': ['Thiruvananthapuram', 'Kochi', 'Kozhikode', 'Thrissur', 'Other'],
  'Punjab': ['Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Other'],
  'Haryana': ['Gurugram', 'Faridabad', 'Panipat', 'Ambala', 'Karnal', 'Other'],
  'Bihar': ['Patna', 'Gaya', 'Muzaffarpur', 'Other'],
  'Andhra Pradesh': ['Visakhapatnam', 'Vijayawada', 'Guntur', 'Tirupati', 'Other'],
  'Odisha': ['Bhubaneswar', 'Cuttack', 'Rourkela', 'Other'],
  'Jharkhand': ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Other'],
  'Chhattisgarh': ['Raipur', 'Bhilai', 'Bilaspur', 'Other'],
  'Goa': ['Panaji', 'Margao', 'Vasco da Gama', 'Other'],
  'Uttarakhand': ['Dehradun', 'Haridwar', 'Rishikesh', 'Other'],
  'Himachal Pradesh': ['Shimla', 'Dharamshala', 'Manali', 'Other'],
  'Assam': ['Guwahati', 'Silchar', 'Dibrugarh', 'Other'],
  'Chandigarh': ['Chandigarh', 'Other'],
  'Jammu and Kashmir': ['Srinagar', 'Jammu', 'Other'],
  'Sikkim': ['Gangtok', 'Other'],
  'Arunachal Pradesh': ['Itanagar', 'Other'],
  'Manipur': ['Imphal', 'Other'],
  'Meghalaya': ['Shillong', 'Other'],
  'Mizoram': ['Aizawl', 'Other'],
  'Nagaland': ['Kohima', 'Dimapur', 'Other'],
  'Tripura': ['Agartala', 'Other'],
  'Ladakh': ['Leh', 'Kargil', 'Other'],
  'Lakshadweep': ['Kavaratti', 'Other'],
  'Puducherry': ['Puducherry', 'Karaikal', 'Other'],
  'Andaman and Nicobar Islands': ['Port Blair', 'Other'],
  'Dadra and Nagar Haveli and Daman and Diu': ['Daman', 'Silvassa', 'Other']
};

// ==================== PRODUCT MASTER DATA ====================
const PRODUCT_MASTER_DATA = [
  // U Profile Baffle - GS
  { id: 'UP-GS-001', name: 'U Shape Baffle 25*25*25 GS', family: 'U Profile Baffle', metal: 'GS', size: '25*25*25', tct: 0.45, plainRate: 33, woodenRate: 52, gaps: { 25: { plain: 119, wooden: 155 }, 50: { plain: 79, wooden: 103 }, 75: { plain: 60, wooden: 78 }, 100: { plain: 48, wooden: 62 }, 125: { plain: 40, wooden: 52 }, 150: { plain: 34, wooden: 44 }, 175: { plain: 30, wooden: 39 }, 200: { plain: 27, wooden: 35 } }, active: true },
  { id: 'UP-GS-002', name: 'U Shape Baffle 25*50*25 GS', family: 'U Profile Baffle', metal: 'GS', size: '25*50*25', tct: 0.45, plainRate: 38, woodenRate: 58, gaps: { 25: { plain: 122, wooden: 161 }, 50: { plain: 81, wooden: 108 }, 75: { plain: 61, wooden: 81 }, 100: { plain: 49, wooden: 65 }, 125: { plain: 41, wooden: 54 }, 150: { plain: 35, wooden: 46 }, 175: { plain: 31, wooden: 41 }, 200: { plain: 28, wooden: 37 } }, active: true },
  { id: 'UP-GS-003', name: 'U Shape Baffle 25*75*25 GS', family: 'U Profile Baffle', metal: 'GS', size: '25*75*25', tct: 0.45, plainRate: 43, woodenRate: 65, gaps: { 25: { plain: 129, wooden: 173 }, 50: { plain: 86, wooden: 115 }, 75: { plain: 65, wooden: 87 }, 100: { plain: 52, wooden: 69 }, 125: { plain: 43, wooden: 58 }, 150: { plain: 37, wooden: 50 }, 175: { plain: 33, wooden: 44 }, 200: { plain: 30, wooden: 40 } }, active: true },
  { id: 'UP-GS-004', name: 'U Shape Baffle 25*100*25 GS', family: 'U Profile Baffle', metal: 'GS', size: '25*100*25', tct: 0.45, plainRate: 48, woodenRate: 72, gaps: { 25: { plain: 134, wooden: 184 }, 50: { plain: 90, wooden: 123 }, 75: { plain: 67, wooden: 92 }, 100: { plain: 54, wooden: 74 }, 125: { plain: 45, wooden: 62 }, 150: { plain: 39, wooden: 53 }, 175: { plain: 34, wooden: 47 }, 200: { plain: 31, wooden: 43 } }, active: true },
  { id: 'UP-GS-005', name: 'U Shape Baffle 30*100*30 GS', family: 'U Profile Baffle', metal: 'GS', size: '30*100*30', tct: 0.50, plainRate: 55, woodenRate: 80, gaps: { 25: { plain: 143, wooden: 195 }, 50: { plain: 95, wooden: 130 }, 75: { plain: 71, wooden: 98 }, 100: { plain: 57, wooden: 78 }, 125: { plain: 48, wooden: 65 }, 150: { plain: 41, wooden: 56 }, 175: { plain: 36, wooden: 50 }, 200: { plain: 33, wooden: 45 } }, active: true },
  { id: 'UP-GS-006', name: 'U Shape Baffle 30*150*30 GS', family: 'U Profile Baffle', metal: 'GS', size: '30*150*30', tct: 0.50, plainRate: 65, woodenRate: 95, gaps: { 25: { plain: 162, wooden: 222 }, 50: { plain: 108, wooden: 148 }, 75: { plain: 81, wooden: 111 }, 100: { plain: 65, wooden: 89 }, 125: { plain: 54, wooden: 74 }, 150: { plain: 46, wooden: 63 }, 175: { plain: 41, wooden: 56 }, 200: { plain: 37, wooden: 51 } }, active: true },
  { id: 'UP-GS-007', name: 'U Shape Baffle 30*200*30 GS', family: 'U Profile Baffle', metal: 'GS', size: '30*200*30', tct: 0.50, plainRate: 75, woodenRate: 110, gaps: { 25: { plain: 180, wooden: 250 }, 50: { plain: 120, wooden: 167 }, 75: { plain: 90, wooden: 125 }, 100: { plain: 72, wooden: 100 }, 125: { plain: 60, wooden: 83 }, 150: { plain: 51, wooden: 71 }, 175: { plain: 45, wooden: 63 }, 200: { plain: 41, wooden: 57 } }, active: true },
  // U Profile Baffle - Aluminium
  { id: 'UP-AL-001', name: 'U Shape Baffle 25*25*25 Alu', family: 'U Profile Baffle', metal: 'Aluminium', size: '25*25*25', tct: 0.45, plainRate: 42, woodenRate: 65, gaps: { 25: { plain: 150, wooden: 195 }, 50: { plain: 100, wooden: 130 }, 75: { plain: 75, wooden: 98 }, 100: { plain: 60, wooden: 78 }, 125: { plain: 50, wooden: 65 }, 150: { plain: 43, wooden: 56 }, 175: { plain: 38, wooden: 49 }, 200: { plain: 34, wooden: 44 } }, active: true },
  { id: 'UP-AL-002', name: 'U Shape Baffle 25*50*25 Alu', family: 'U Profile Baffle', metal: 'Aluminium', size: '25*50*25', tct: 0.45, plainRate: 48, woodenRate: 73, gaps: { 25: { plain: 155, wooden: 203 }, 50: { plain: 103, wooden: 135 }, 75: { plain: 78, wooden: 102 }, 100: { plain: 62, wooden: 81 }, 125: { plain: 52, wooden: 68 }, 150: { plain: 44, wooden: 58 }, 175: { plain: 39, wooden: 51 }, 200: { plain: 35, wooden: 46 } }, active: true },
  { id: 'UP-AL-003', name: 'U Shape Baffle 25*75*25 Alu', family: 'U Profile Baffle', metal: 'Aluminium', size: '25*75*25', tct: 0.45, plainRate: 54, woodenRate: 82, gaps: { 25: { plain: 163, wooden: 218 }, 50: { plain: 108, wooden: 145 }, 75: { plain: 82, wooden: 109 }, 100: { plain: 65, wooden: 87 }, 125: { plain: 54, wooden: 73 }, 150: { plain: 47, wooden: 62 }, 175: { plain: 41, wooden: 55 }, 200: { plain: 37, wooden: 50 } }, active: true },
  { id: 'UP-AL-004', name: 'U Shape Baffle 25*100*25 Alu', family: 'U Profile Baffle', metal: 'Aluminium', size: '25*100*25', tct: 0.45, plainRate: 60, woodenRate: 90, gaps: { 25: { plain: 170, wooden: 232 }, 50: { plain: 113, wooden: 155 }, 75: { plain: 85, wooden: 116 }, 100: { plain: 68, wooden: 93 }, 125: { plain: 57, wooden: 78 }, 150: { plain: 49, wooden: 67 }, 175: { plain: 43, wooden: 59 }, 200: { plain: 39, wooden: 53 } }, active: true },
  // R Profile - GS
  { id: 'RP-GS-001', name: 'R Profile 15mm GS', family: 'R Profile', metal: 'GS', size: '15mm', tct: 0.45, plainRate: 22, woodenRate: 35, gaps: { 8: { plain: 90, wooden: 135 }, 16: { plain: 65, wooden: 98 }, 27: { plain: 48, wooden: 72 }, 40: { plain: 38, wooden: 57 }, 50: { plain: 33, wooden: 50 } }, active: true },
  { id: 'RP-GS-002', name: 'R Profile 25mm GS', family: 'R Profile', metal: 'GS', size: '25mm', tct: 0.45, plainRate: 26, woodenRate: 40, gaps: { 8: { plain: 100, wooden: 150 }, 16: { plain: 72, wooden: 108 }, 27: { plain: 53, wooden: 80 }, 40: { plain: 42, wooden: 63 }, 50: { plain: 37, wooden: 55 } }, active: true },
  { id: 'RP-GS-003', name: 'R Profile 35mm GS', family: 'R Profile', metal: 'GS', size: '35mm', tct: 0.50, plainRate: 30, woodenRate: 46, gaps: { 8: { plain: 110, wooden: 165 }, 16: { plain: 80, wooden: 120 }, 27: { plain: 59, wooden: 89 }, 40: { plain: 47, wooden: 71 }, 50: { plain: 41, wooden: 62 } }, active: true },
  // R Profile - Aluminium
  { id: 'RP-AL-001', name: 'R Profile 15mm Alu', family: 'R Profile', metal: 'Aluminium', size: '15mm', tct: 0.45, plainRate: 28, woodenRate: 44, gaps: { 8: { plain: 113, wooden: 169 }, 16: { plain: 82, wooden: 123 }, 27: { plain: 60, wooden: 90 }, 40: { plain: 48, wooden: 72 }, 50: { plain: 42, wooden: 63 } }, active: true },
  { id: 'RP-AL-002', name: 'R Profile 25mm Alu', family: 'R Profile', metal: 'Aluminium', size: '25mm', tct: 0.45, plainRate: 33, woodenRate: 50, gaps: { 8: { plain: 125, wooden: 188 }, 16: { plain: 90, wooden: 135 }, 27: { plain: 67, wooden: 100 }, 40: { plain: 53, wooden: 79 }, 50: { plain: 46, wooden: 69 } }, active: true },
  // C Profile - GS
  { id: 'CP-GS-001', name: 'C Profile 25mm GS', family: 'C Profile', metal: 'GS', size: '25mm', tct: 0.45, plainRate: 28, woodenRate: 43, gaps: { 8: { plain: 95, wooden: 140 }, 16: { plain: 68, wooden: 100 } }, active: true },
  { id: 'CP-GS-002', name: 'C Profile 50mm GS', family: 'C Profile', metal: 'GS', size: '50mm', tct: 0.45, plainRate: 35, woodenRate: 53, gaps: { 8: { plain: 115, wooden: 170 }, 16: { plain: 82, wooden: 122 } }, active: true },
  { id: 'CP-GS-003', name: 'C Profile 75mm GS', family: 'C Profile', metal: 'GS', size: '75mm', tct: 0.50, plainRate: 42, woodenRate: 63, gaps: { 8: { plain: 135, wooden: 200 }, 16: { plain: 97, wooden: 143 } }, active: true },
  // C Profile - Aluminium
  { id: 'CP-AL-001', name: 'C Profile 25mm Alu', family: 'C Profile', metal: 'Aluminium', size: '25mm', tct: 0.45, plainRate: 35, woodenRate: 54, gaps: { 8: { plain: 119, wooden: 175 }, 16: { plain: 85, wooden: 125 } }, active: true },
  { id: 'CP-AL-002', name: 'C Profile 50mm Alu', family: 'C Profile', metal: 'Aluminium', size: '50mm', tct: 0.45, plainRate: 44, woodenRate: 67, gaps: { 8: { plain: 144, wooden: 213 }, 16: { plain: 103, wooden: 152 } }, active: true },
  // S Profile - GS
  { id: 'SP-GS-001', name: 'S Profile 50mm GS', family: 'S Profile', metal: 'GS', size: '50mm', tct: 0.50, plainRate: 42, woodenRate: 63, gaps: { 25: { plain: 100, wooden: 150 }, 50: { plain: 72, wooden: 108 } }, active: true },
  { id: 'SP-GS-002', name: 'S Profile 100mm GS', family: 'S Profile', metal: 'GS', size: '100mm', tct: 0.50, plainRate: 55, woodenRate: 82, gaps: { 25: { plain: 125, wooden: 188 }, 50: { plain: 90, wooden: 135 } }, active: true },
  // F Profile - GS
  { id: 'FP-GS-001', name: 'F Profile 50mm GS', family: 'F Profile', metal: 'GS', size: '50mm', tct: 0.50, plainRate: 45, woodenRate: 68, gaps: { 25: { plain: 108, wooden: 162 }, 50: { plain: 78, wooden: 117 } }, active: true },
  // Open Cell Ceiling
  { id: 'OCC-GS-001', name: 'Open Cell 50*50mm GS', family: 'Open Cell Ceiling', metal: 'GS', size: '50*50mm', tct: 0.40, plainRate: 85, woodenRate: 120, gaps: {}, active: true },
  { id: 'OCC-GS-002', name: 'Open Cell 100*100mm GS', family: 'Open Cell Ceiling', metal: 'GS', size: '100*100mm', tct: 0.40, plainRate: 65, woodenRate: 95, gaps: {}, active: true },
  { id: 'OCC-AL-001', name: 'Open Cell 50*50mm Alu', family: 'Open Cell Ceiling', metal: 'Aluminium', size: '50*50mm', tct: 0.40, plainRate: 107, woodenRate: 150, gaps: {}, active: true },
  // Lay-In Tiles
  { id: 'LIT-GS-001', name: 'Lay-In Tile 600*600mm GS 0.50mm', family: 'Lay-In Tile', metal: 'GS', size: '600*600mm', tct: 0.50, plainRate: 52, woodenRate: 78, gaps: {}, active: true },
  { id: 'LIT-GS-002', name: 'Lay-In Tile 600*600mm GS 0.60mm', family: 'Lay-In Tile', metal: 'GS', size: '600*600mm', tct: 0.60, plainRate: 58, woodenRate: 85, gaps: {}, active: true },
  { id: 'LIT-AL-001', name: 'Lay-In Tile 600*600mm Alu 0.50mm', family: 'Lay-In Tile', metal: 'Aluminium', size: '600*600mm', tct: 0.50, plainRate: 72, woodenRate: 105, gaps: {}, active: true },
  // Clip-In Tiles
  { id: 'CIT-GS-001', name: 'Clip-In Tile 600*600mm GS 0.50mm', family: 'Clip-In Tile', metal: 'GS', size: '600*600mm', tct: 0.50, plainRate: 58, woodenRate: 85, gaps: {}, active: true },
  { id: 'CIT-GS-002', name: 'Clip-In Tile 300*1200mm GS 0.50mm', family: 'Clip-In Tile', metal: 'GS', size: '300*1200mm', tct: 0.50, plainRate: 62, woodenRate: 90, gaps: {}, active: true },
  { id: 'CIT-AL-001', name: 'Clip-In Tile 600*600mm Alu 0.50mm', family: 'Clip-In Tile', metal: 'Aluminium', size: '600*600mm', tct: 0.50, plainRate: 78, woodenRate: 112, gaps: {}, active: true },
  // Corner Profiles
  { id: 'COR-GS-001', name: 'C Corner Profile GS', family: 'Corner Profiles', metal: 'GS', size: 'Standard', tct: 0.50, plainRate: 18, woodenRate: 28, gaps: {}, active: true },
  { id: 'COR-GS-002', name: 'G Corner Profile GS', family: 'Corner Profiles', metal: 'GS', size: 'Standard', tct: 0.50, plainRate: 20, woodenRate: 30, gaps: {}, active: true },
  { id: 'COR-GS-003', name: 'J Corner Profile GS', family: 'Corner Profiles', metal: 'GS', size: 'Standard', tct: 0.50, plainRate: 18, woodenRate: 28, gaps: {}, active: true },
  { id: 'COR-GS-004', name: 'L Corner Profile GS', family: 'Corner Profiles', metal: 'GS', size: 'Standard', tct: 0.50, plainRate: 16, woodenRate: 25, gaps: {}, active: true },
  // Couplers/Jointers
  { id: 'CJ-GS-001', name: 'Coupler/Jointer Standard GS', family: 'Coupler/Jointers', metal: 'GS', size: 'Standard', tct: 0.50, plainRate: 8, woodenRate: 12, gaps: {}, active: true },
  // End Caps
  { id: 'EC-GS-001', name: 'End Cap Standard GS', family: 'End Caps', metal: 'GS', size: 'Standard', tct: 0.50, plainRate: 5, woodenRate: 8, gaps: {}, active: true },
  // Suspension Grid
  { id: 'SG-GS-001', name: 'Main Runner 38mm T-Grid GS', family: 'Suspension Grid', metal: 'GS', size: '3660mm', tct: 0.30, plainRate: 45, woodenRate: 0, gaps: {}, active: true },
  { id: 'SG-GS-002', name: 'Cross Tee 600mm T-Grid GS', family: 'Suspension Grid', metal: 'GS', size: '600mm', tct: 0.30, plainRate: 18, woodenRate: 0, gaps: {}, active: true },
  { id: 'SG-GS-003', name: 'Cross Tee 1200mm T-Grid GS', family: 'Suspension Grid', metal: 'GS', size: '1200mm', tct: 0.30, plainRate: 28, woodenRate: 0, gaps: {}, active: true },
  { id: 'SG-GS-004', name: 'Wall Angle 24mm GS', family: 'Suspension Grid', metal: 'GS', size: '3000mm', tct: 0.40, plainRate: 22, woodenRate: 0, gaps: {}, active: true },
  // Accessories
  { id: 'ACC-001', name: 'Threaded Rod 8mm', family: 'Accessories', metal: 'GS', size: '1000mm', tct: 0, plainRate: 28, woodenRate: 0, gaps: {}, active: true },
  { id: 'ACC-002', name: 'Spring Clip', family: 'Accessories', metal: 'GS', size: 'Standard', tct: 0, plainRate: 5, woodenRate: 0, gaps: {}, active: true },
  { id: 'ACC-003', name: 'Anchor Fastener 8mm', family: 'Accessories', metal: 'GS', size: 'Standard', tct: 0, plainRate: 8, woodenRate: 0, gaps: {}, active: true },
  { id: 'ACC-004', name: 'Pop Rivet', family: 'Accessories', metal: 'Aluminium', size: 'Standard', tct: 0, plainRate: 1.5, woodenRate: 0, gaps: {}, active: true },
  // Tube Baffle - Aluminium
  { id: 'TB-AL-001', name: 'Tube Baffle 30*30mm Alu', family: 'Tube Baffle', metal: 'Aluminium', size: '30*30mm', tct: 0.80, plainRate: 85, woodenRate: 120, gaps: { 25: { plain: 195, wooden: 275 }, 50: { plain: 130, wooden: 183 }, 75: { plain: 98, wooden: 138 }, 100: { plain: 78, wooden: 110 } }, active: true },
  { id: 'TB-AL-002', name: 'Tube Baffle 50*50mm Alu', family: 'Tube Baffle', metal: 'Aluminium', size: '50*50mm', tct: 0.80, plainRate: 105, woodenRate: 148, gaps: { 25: { plain: 230, wooden: 325 }, 50: { plain: 153, wooden: 217 }, 75: { plain: 115, wooden: 163 }, 100: { plain: 92, wooden: 130 } }, active: true },
  { id: 'TB-AL-003', name: 'Tube Baffle 50*100mm Alu', family: 'Tube Baffle', metal: 'Aluminium', size: '50*100mm', tct: 1.00, plainRate: 145, woodenRate: 205, gaps: { 25: { plain: 310, wooden: 438 }, 50: { plain: 207, wooden: 292 }, 75: { plain: 155, wooden: 219 }, 100: { plain: 124, wooden: 175 } }, active: true },
  // Open Cell Cladding
  { id: 'OCCL-GS-001', name: 'Open Cell Cladding 50*50mm GS', family: 'Open Cell Cladding', metal: 'GS', size: '50*50mm', tct: 0.50, plainRate: 95, woodenRate: 135, gaps: {}, active: true },
  { id: 'OCCL-AL-001', name: 'Open Cell Cladding 50*50mm Alu', family: 'Open Cell Cladding', metal: 'Aluminium', size: '50*50mm', tct: 0.50, plainRate: 120, woodenRate: 168, gaps: {}, active: true },
  // Cell Triangle
  { id: 'CT-GS-001', name: 'Cell Triangle 100mm GS', family: 'Cell Triangle', metal: 'GS', size: '100mm', tct: 0.45, plainRate: 75, woodenRate: 108, gaps: {}, active: true },
  { id: 'CT-AL-001', name: 'Cell Triangle 100mm Alu', family: 'Cell Triangle', metal: 'Aluminium', size: '100mm', tct: 0.45, plainRate: 95, woodenRate: 135, gaps: {}, active: true },
];


// ==================== UTILITY FUNCTIONS ====================
const formatCurrency = (amount) => {
  if (!amount && amount !== 0) return '₹ 0';
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  if (isNaN(num)) return '₹ 0';
  return '₹ ' + num.toLocaleString('en-IN', { maximumFractionDigits: 0 });
};

const formatDate = (dateStr) => {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
};

const formatTime = (timeStr) => {
  if (!timeStr) return '';
  const [h, m] = timeStr.split(':');
  const hr = parseInt(h);
  const ampm = hr >= 12 ? 'PM' : 'AM';
  const hr12 = hr % 12 || 12;
  return `${hr12}:${m} ${ampm}`;
};

const formatPhone = (phone) => {
  if (!phone) return '';
  const p = phone.replace(/\D/g, '');
  if (p.length === 10) return `+91 ${p.slice(0, 5)} ${p.slice(5)}`;
  return phone;
};

const generateId = (prefix = 'ID') => `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;

const generateLeadNo = (index) => {
  const d = new Date();
  const yy = d.getFullYear().toString().slice(2);
  const mm = (d.getMonth() + 1).toString().padStart(2, '0');
  return `SEPL/LEAD/${yy}/${mm}/${(index + 1).toString().padStart(4, '0')}`;
};

const generateQuotationNo = (index) => {
  const d = new Date();
  const yy = d.getFullYear().toString().slice(2);
  const mmyy = (d.getMonth() + 1).toString().padStart(2, '0') + yy;
  return `SEPL/${yy}/${mmyy}/${(index + 1).toString().padStart(3, '0')}`;
};

const timeAgo = (dateStr) => {
  if (!dateStr) return '';
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} hr ago`;
  const days = Math.floor(hrs / 24);
  return `${days} day${days > 1 ? 's' : ''} ago`;
};

const isOfficeHours = () => {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();
  const min = now.getMinutes();
  const timeVal = hour * 60 + min;
  return day >= 1 && day <= 6 && timeVal >= 600 && timeVal <= 1110;
};

const getStageColor = (stage) => {
  const colors = {
    'New Lead': 'bg-blue-100 text-blue-800', 'Initial Contact': 'bg-blue-100 text-blue-800',
    'Site Visit Planned': 'bg-indigo-100 text-indigo-800', 'Site Visit Done': 'bg-indigo-100 text-indigo-800',
    'Spec Discussion': 'bg-purple-100 text-purple-800', 'Budget Discussion': 'bg-purple-100 text-purple-800',
    'Quote Requested': 'bg-orange-100 text-orange-800', 'Follow-up Active': 'bg-yellow-100 text-yellow-800',
    'Under Discussion': 'bg-blue-100 text-blue-800', 'Sample Stage': 'bg-indigo-100 text-indigo-800',
    'Spec Finalized': 'bg-purple-100 text-purple-800', 'Quotation in Progress': 'bg-orange-100 text-orange-800',
    'Quotation Sent': 'bg-orange-100 text-orange-800', 'Negotiation': 'bg-yellow-100 text-yellow-800',
    'Order Expected': 'bg-emerald-100 text-emerald-800',
    'Converted': 'bg-green-100 text-green-800', 'Won': 'bg-green-100 text-green-800',
    'Lost': 'bg-red-100 text-red-800', 'Cold': 'bg-gray-100 text-gray-800',
    'On Hold': 'bg-gray-100 text-gray-600',
    'Draft': 'bg-gray-100 text-gray-800', 'Pending Approval': 'bg-yellow-100 text-yellow-800',
    'Changes Requested': 'bg-orange-100 text-orange-800', 'Approved': 'bg-green-100 text-green-800',
    'Shared with Client': 'bg-blue-100 text-blue-800', 'Under Negotiation': 'bg-yellow-100 text-yellow-800',
    'Revised': 'bg-purple-100 text-purple-800',
  };
  return colors[stage] || 'bg-gray-100 text-gray-800';
};

const getPriorityColor = (priority) => {
  if (priority === 'High') return 'bg-red-100 text-red-800';
  if (priority === 'Medium') return 'bg-yellow-100 text-yellow-800';
  return 'bg-green-100 text-green-800';
};

// AI Simulation Functions
const aiParseNotes = (text) => {
  if (!text || text.length < 10) return null;
  const lower = text.toLowerCase();
  const positiveWords = ['interested', 'confirmed', 'approved', 'ready', 'positive', 'agree', 'yes', 'good', 'proceed', 'finalize'];
  const negativeWords = ['cancelled', 'lost', 'budget cut', 'competitor', 'not interested', 'delay', 'reject', 'no', 'expensive'];
  const posCount = positiveWords.filter(w => lower.includes(w)).length;
  const negCount = negativeWords.filter(w => lower.includes(w)).length;
  const sentiment = posCount > negCount ? 'Positive' : negCount > posCount ? 'Negative' : 'Neutral';
  const requirements = PRODUCT_OPTIONS.filter(p => lower.includes(p.toLowerCase().split(' ')[0].toLowerCase()));
  const actionItems = text.split(/[.!?]/).filter(s => /will|needs|require|send|schedule|follow|call|visit|share/i.test(s)).map(s => s.trim()).filter(Boolean);
  const budgetSignal = /lakh|crore|budget.*high|premium/i.test(text) ? 'High' : /budget.*low|cost.*concern|cheap/i.test(text) ? 'Low' : 'Medium';
  const timelineSignal = /urgent|immediate|asap|this week/i.test(text) ? 'Immediate' : /next month|soon|short/i.test(text) ? 'Short Term' : /next quarter|3.month/i.test(text) ? 'Medium' : 'Long Term';
  const decisionMaker = /md|director|owner|final decision|decision maker/i.test(text) ? 'Yes' : /manager|engineer/i.test(text) ? 'Possibly' : 'No';
  const competitorMentioned = COMPETITORS.filter(c => lower.includes(c.toLowerCase()));
  return { sentiment, requirements, actionItems: actionItems.slice(0, 5), budgetSignal, timelineSignal, decisionMaker, competitorMentioned, summary: text.slice(0, 150) + (text.length > 150 ? '...' : '') };
};


// ==================== SEED DATA ====================
const createSeedData = () => {
  const now = new Date();
  const today = now.toISOString().split('T')[0];
  const yesterday = new Date(now - 86400000).toISOString().split('T')[0];
  const twoDaysAgo = new Date(now - 172800000).toISOString().split('T')[0];
  const threeDaysAgo = new Date(now - 259200000).toISOString().split('T')[0];
  const oneWeekAgo = new Date(now - 604800000).toISOString().split('T')[0];
  const twoWeeksAgo = new Date(now - 1209600000).toISOString().split('T')[0];
  const tomorrow = new Date(now.getTime() + 86400000).toISOString().split('T')[0];
  const dayAfter = new Date(now.getTime() + 172800000).toISOString().split('T')[0];

  const users = [
    { id: 'USR-001', name: 'Vishal Thakkar', email: 'admin@schepper.in', password: 'Schepper@2025', role: 'SUPER_ADMIN', phone: '9574590247', designation: 'Business Head', department: 'Management', reportingManager: null, status: 'active', joiningDate: '2020-01-15', avatar: 'VT', permissions: ['*'] },
    { id: 'USR-002', name: 'Pooja Sharma', email: 'pooja@schepper.in', password: 'Pooja@2025', role: 'MANAGER', phone: '9033011475', designation: 'Sales Manager', department: 'Sales', reportingManager: 'USR-001', status: 'active', joiningDate: '2021-06-01', avatar: 'PS', permissions: ['leads.*', 'inquiry.*', 'quotation.*', 'reports.view', 'directory.*'] },
    { id: 'USR-003', name: 'Rahul Patel', email: 'rahul@schepper.in', password: 'Rahul@2025', role: 'SALES_EXEC', phone: '9876543210', designation: 'Sales Executive', department: 'Sales', reportingManager: 'USR-002', status: 'active', joiningDate: '2022-03-15', avatar: 'RP', permissions: ['leads.create', 'leads.view', 'leads.edit', 'inquiry.create', 'inquiry.view', 'inquiry.edit', 'quotation.create', 'quotation.view', 'directory.view', 'directory.call'] },
    { id: 'USR-004', name: 'Ankit Modi', email: 'ankit@schepper.in', password: 'Ankit@2025', role: 'SALES_EXEC', phone: '9876543211', designation: 'Sales Executive', department: 'Sales', reportingManager: 'USR-002', status: 'active', joiningDate: '2023-01-10', avatar: 'AM', permissions: ['leads.create', 'leads.view', 'leads.edit', 'inquiry.create', 'inquiry.view', 'inquiry.edit', 'quotation.create', 'quotation.view', 'directory.view', 'directory.call'] },
    { id: 'USR-005', name: 'Neha Desai', email: 'neha@schepper.in', password: 'Neha@2025', role: 'SALES_EXEC', phone: '9876543212', designation: 'Sales Executive', department: 'Sales', reportingManager: 'USR-002', status: 'active', joiningDate: '2023-08-20', avatar: 'ND', permissions: ['leads.create', 'leads.view', 'leads.edit', 'inquiry.create', 'inquiry.view', 'inquiry.edit', 'quotation.create', 'quotation.view', 'directory.view', 'directory.call'] },
    { id: 'USR-006', name: 'Mehul Joshi', email: 'mehul@schepper.in', password: 'Mehul@2025', role: 'VIEWER', phone: '9876543213', designation: 'Operations Head', department: 'Operations', reportingManager: 'USR-001', status: 'active', joiningDate: '2022-09-01', avatar: 'MJ', permissions: ['reports.view', 'leads.view', 'inquiry.view', 'quotation.view'] }
  ];

  const leads = [
    { id: 'LEAD-001', leadNo: 'SEPL/LEAD/26/03/0001', date: twoWeeksAgo, project: 'Gala Business Hub', company: 'Gala Developers Pvt Ltd', category: 'Corporate Office', area: 12000, estimatedValue: 2400000, products: ['Metal Ceiling (GI)', 'Baffle/Linear System'], stage: 'Quote Requested', priority: 'High', source: 'Architect Reference', state: 'Gujarat', city: 'Ahmedabad', pin: '380054', address: 'SG Highway, Near Judges Bungalow', contacts: [{ name: 'Rajesh Gala', designation: 'Owner/Director/MD', mobile: '9898123456', email: 'rajesh@galadevelopers.com', whatsapp: '9898123456' }, { name: 'Priya Mehta', designation: 'Architect', mobile: '9898234567', email: 'priya@designs.com', whatsapp: '9898234567' }], notes: 'Client interested in U Profile Baffle for lobby area. Budget seems high. Director Rajesh Gala will make final decision. Wants wooden finish for reception. Need to send samples urgently.', assignedTo: 'USR-003', gpsLat: 23.0225, gpsLng: 72.5714 },
    { id: 'LEAD-002', leadNo: 'SEPL/LEAD/26/03/0002', date: oneWeekAgo, project: 'Saffron Towers Phase 2', company: 'Saffron Group', category: 'Residential Township', area: 25000, estimatedValue: 5000000, products: ['Metal Ceiling (GI)', 'Exterior Cladding (GI)', 'Facade System'], stage: 'Site Visit Done', priority: 'High', source: 'Builder/Developer', state: 'Gujarat', city: 'Surat', pin: '395007', address: 'Vesu, Near VR Mall', contacts: [{ name: 'Kamlesh Shah', designation: 'Project Manager', mobile: '9879876543', email: 'kamlesh@saffrongroup.in', whatsapp: '9879876543' }], notes: 'Large residential project. Phase 1 used competitor Armstrong. Client comparing our rates. Need competitive pricing for U Profile and facade.', assignedTo: 'USR-003', gpsLat: 21.1702, gpsLng: 72.8311 },
    { id: 'LEAD-003', leadNo: 'SEPL/LEAD/26/03/0003', date: oneWeekAgo, project: 'Green Valley Hospital', company: 'Green Valley Healthcare', category: 'Hospital/Healthcare', area: 8000, estimatedValue: 1600000, products: ['Clip-In Tile System', 'Lay-In Tile System'], stage: 'Spec Discussion', priority: 'Medium', source: 'Direct Client Visit', state: 'Gujarat', city: 'Vadodara', pin: '390007', address: 'Alkapuri, Sayajigunj', contacts: [{ name: 'Dr. Amit Patel', designation: 'Owner/Director/MD', mobile: '9825678901', email: 'amit@greenvalley.com', whatsapp: '9825678901' }], notes: 'Hospital expansion project. Need antimicrobial finish. Client is interested but budget discussions pending. Timeline is 3 months.', assignedTo: 'USR-004', gpsLat: 22.3072, gpsLng: 73.1812 },
    { id: 'LEAD-004', leadNo: 'SEPL/LEAD/26/03/0004', date: threeDaysAgo, project: 'TechPark One Hitech City', company: 'Cyber Infra Ltd', category: 'IT Park', area: 45000, estimatedValue: 9000000, products: ['Metal Ceiling (Aluminium)', 'Open Cell Ceiling', 'Baffle/Linear System'], stage: 'Budget Discussion', priority: 'High', source: 'Architect Reference', state: 'Telangana', city: 'Hyderabad', pin: '500081', address: 'Hitech City, Madhapur', contacts: [{ name: 'Vikram Reddy', designation: 'CEO/COO/CFO', mobile: '9848012345', email: 'vikram@cyberinfra.com', whatsapp: '9848012345' }, { name: 'Sunita Rao', designation: 'Interior Designer', mobile: '9848098765', email: 'sunita@designstudio.com', whatsapp: '9848098765' }], notes: 'Massive IT park project. Aluminium preferred for premium look. Open cell for food court. Client wants samples and mock-up at site. Budget is not a constraint. Decision expected in 2 weeks.', assignedTo: 'USR-003', gpsLat: 17.4435, gpsLng: 78.3772 },
    { id: 'LEAD-005', leadNo: 'SEPL/LEAD/26/03/0005', date: twoDaysAgo, project: 'Royal Heritage Hotel', company: 'Royal Group of Hotels', category: 'Hospitality/Hotel', area: 15000, estimatedValue: 4500000, products: ['Metal Ceiling (Aluminium)', 'Tube Baffle', 'Facade System'], stage: 'Initial Contact', priority: 'Medium', source: 'Exhibition/Trade Show', state: 'Rajasthan', city: 'Jaipur', pin: '302001', address: 'MI Road, Near Hawa Mahal', contacts: [{ name: 'Suresh Jain', designation: 'Owner/Director/MD', mobile: '9829876543', email: 'suresh@royalhotels.com', whatsapp: '9829876543' }], notes: 'Heritage hotel renovation. Need custom wooden finish for Rajasthani theme. Interested in tube baffles for lobby. Meeting scheduled next week.', assignedTo: 'USR-004', gpsLat: 26.9124, gpsLng: 75.7873 },
    { id: 'LEAD-006', leadNo: 'SEPL/LEAD/26/03/0006', date: twoDaysAgo, project: 'Metro Mall Andheri', company: 'Metro Properties', category: 'Retail/Mall', area: 30000, estimatedValue: 6000000, products: ['Metal Ceiling (GI)', 'Open Cell Ceiling', 'Clip-In Tile System'], stage: 'New Lead', priority: 'High', source: 'Cold Call', state: 'Maharashtra', city: 'Mumbai', pin: '400069', address: 'Andheri West, Near DN Nagar Metro', contacts: [{ name: 'Deepak Mehta', designation: 'Project Manager', mobile: '9820123456', email: 'deepak@metroproperties.com', whatsapp: '9820123456' }], notes: 'New mall project. Phase 1 is 30000 sqft food court and common areas. Client is comparing 3 vendors. Need to send quotation quickly.', assignedTo: 'USR-005', gpsLat: 19.1197, gpsLng: 72.8464 },
    { id: 'LEAD-007', leadNo: 'SEPL/LEAD/26/03/0007', date: yesterday, project: 'Orchid Residency', company: 'Orchid Builders', category: 'Residential Township', area: 5000, estimatedValue: 750000, products: ['Metal Ceiling (GI)', 'Lay-In Tile System'], stage: 'New Lead', priority: 'Low', source: 'WhatsApp Inquiry', state: 'Gujarat', city: 'Rajkot', pin: '360001', address: 'Kalavad Road', contacts: [{ name: 'Bhavesh Kothari', designation: 'Contractor', mobile: '9824567890', email: '', whatsapp: '9824567890' }], notes: 'Small residential project. Looking for basic metal ceiling tiles. Budget conscious client.', assignedTo: 'USR-005', gpsLat: 22.3039, gpsLng: 70.8022 },
    { id: 'LEAD-008', leadNo: 'SEPL/LEAD/26/03/0008', date: yesterday, project: 'AIIMS Extension Block', company: 'Government of India', category: 'Government Building', area: 20000, estimatedValue: 3500000, products: ['Clip-In Tile System', 'Lay-In Tile System', 'Metal Ceiling (GI)'], stage: 'New Lead', priority: 'Medium', source: 'Tender/Government', state: 'Gujarat', city: 'Gandhinagar', pin: '382010', address: 'Sector 26, Gandhinagar', contacts: [{ name: 'R.K. Sharma', designation: 'Site Engineer', mobile: '9871234567', email: 'rksharma@cpwd.gov.in', whatsapp: '9871234567' }], notes: 'Government tender project. AIIMS hospital extension. Need to comply with all government specifications. Long payment cycle expected.', assignedTo: 'USR-003', gpsLat: 23.2156, gpsLng: 72.6369 },
    { id: 'LEAD-009', leadNo: 'SEPL/LEAD/26/03/0009', date: today, project: 'Stellar Business Park', company: 'Stellar Developers', category: 'Corporate Office', area: 18000, estimatedValue: 3600000, products: ['Metal Ceiling (Aluminium)', 'Baffle/Linear System', 'Open Cell Ceiling'], stage: 'New Lead', priority: 'High', source: 'LinkedIn', state: 'Delhi', city: 'New Delhi', pin: '110001', address: 'Connaught Place', contacts: [{ name: 'Amit Khanna', designation: 'CEO/COO/CFO', mobile: '9811234567', email: 'amit@stellardev.com', whatsapp: '9811234567' }], notes: 'Premium office space. Client wants Aluminium finish throughout. Interested in Schepper after seeing our work at another site. Ready to proceed quickly.', assignedTo: 'USR-004', gpsLat: 28.6315, gpsLng: 77.2167 },
    { id: 'LEAD-010', leadNo: 'SEPL/LEAD/26/03/0010', date: today, project: 'Shree Ram Educational Campus', company: 'Shree Ram Trust', category: 'Educational Institution', area: 10000, estimatedValue: 1500000, products: ['Lay-In Tile System', 'Metal Ceiling (GI)'], stage: 'New Lead', priority: 'Low', source: 'Existing Client Referral', state: 'Gujarat', city: 'Ahmedabad', pin: '380015', address: 'Satellite Road, Ahmedabad', contacts: [{ name: 'Haresh Trivedi', designation: 'Admin', mobile: '9825098765', email: 'haresh@shreeram.edu', whatsapp: '9825098765' }], notes: 'Educational campus new building. Budget is moderate. Looking for cost effective ceiling solutions. Referred by Gala Developers.', assignedTo: 'USR-005', gpsLat: 23.0276, gpsLng: 72.5292 },
    { id: 'LEAD-011', leadNo: 'SEPL/LEAD/26/03/0011', date: threeDaysAgo, project: 'Sunflower Warehouse', company: 'Sunflower Logistics', category: 'Warehouse', area: 50000, estimatedValue: 5000000, products: ['Metal Ceiling (GI)', 'Exterior Cladding (GI)'], stage: 'Follow-up Active', priority: 'Medium', source: 'Broker/Agent', state: 'Gujarat', city: 'Ahmedabad', pin: '382405', address: 'Sanand GIDC', contacts: [{ name: 'Nilesh Prajapati', designation: 'Purchase Manager', mobile: '9898456789', email: 'nilesh@sunflowerlog.com', whatsapp: '9898456789' }], notes: 'Large warehouse project. Primarily needs exterior cladding and basic ceiling. Price sensitive. Broker Jignesh brought this lead.', assignedTo: 'USR-003', gpsLat: 22.9912, gpsLng: 72.3806 },
    { id: 'LEAD-012', leadNo: 'SEPL/LEAD/26/03/0012', date: oneWeekAgo, project: 'Platinum Mall Renovation', company: 'Platinum Properties', category: 'Retail/Mall', area: 8000, estimatedValue: 1200000, products: ['Open Cell Ceiling', 'Clip-In Tile System'], stage: 'Lost', priority: 'Medium', source: 'Direct Client Visit', state: 'Maharashtra', city: 'Pune', pin: '411001', address: 'Koregaon Park', contacts: [{ name: 'Mahesh Kale', designation: 'Project Manager', mobile: '9822345678', email: 'mahesh@platinumprop.com', whatsapp: '9822345678' }], notes: 'Lost to Hunter Douglas. Client said their rates were 10% lower. Need to review pricing for open cell products.', assignedTo: 'USR-004', lossReason: 'Competitor Won', lossComment: 'Lost to Hunter Douglas - 10% lower pricing', gpsLat: 18.5362, gpsLng: 73.8939 },
    { id: 'LEAD-013', leadNo: 'SEPL/LEAD/26/03/0013', date: twoWeeksAgo, project: 'Galaxy IT Tower', company: 'Galaxy Infotech', category: 'IT Park', area: 22000, estimatedValue: 4400000, products: ['Metal Ceiling (Aluminium)', 'Baffle/Linear System'], stage: 'Converted', priority: 'High', source: 'Architect Reference', state: 'Karnataka', city: 'Bengaluru', pin: '560066', address: 'Electronic City Phase 1', contacts: [{ name: 'Karthik Nair', designation: 'CEO/COO/CFO', mobile: '9845678901', email: 'karthik@galaxyinfo.com', whatsapp: '9845678901' }], notes: 'Converted to inquiry. Large IT tower project. Premium aluminium ceiling with wooden baffle system. Client is quality focused.', assignedTo: 'USR-003', gpsLat: 12.8456, gpsLng: 77.6603 },
    { id: 'LEAD-014', leadNo: 'SEPL/LEAD/26/03/0014', date: yesterday, project: 'Patel Industrial Park', company: 'Patel Industries', category: 'Industrial', area: 35000, estimatedValue: 3500000, products: ['Metal Ceiling (GI)', 'Exterior Cladding (GI)'], stage: 'New Lead', priority: 'Medium', source: 'Employee Referral', state: 'Gujarat', city: 'Morbi', pin: '363641', address: 'GIDC Morbi', contacts: [{ name: 'Jayesh Patel', designation: 'Owner/Director/MD', mobile: '9825345678', email: 'jayesh@patelindustries.com', whatsapp: '9825345678' }], notes: 'Industrial park construction. Needs basic GI ceiling and exterior cladding. Referred by our factory team.', assignedTo: 'USR-005', gpsLat: 22.8120, gpsLng: 70.8370 },
    { id: 'LEAD-015', leadNo: 'SEPL/LEAD/26/03/0015', date: today, project: 'Skyline Residences', company: 'Skyline Developers', category: 'Residential Township', area: 12000, estimatedValue: 2000000, products: ['Metal Ceiling (GI)', 'Baffle/Linear System', 'Facade System'], stage: 'New Lead', priority: 'Medium', source: 'Website/Online', state: 'Gujarat', city: 'Ahmedabad', pin: '380058', address: 'South Bopal', contacts: [{ name: 'Ravi Shankar', designation: 'Architect', mobile: '9879012345', email: 'ravi@skylinedev.com', whatsapp: '9879012345' }], notes: 'Premium residential project. Architect driven requirement. Wants modern baffle ceiling in common areas and facade for building exterior.', assignedTo: 'USR-003', gpsLat: 23.0145, gpsLng: 72.4714 },
    { id: 'LEAD-016', leadNo: 'SEPL/LEAD/26/03/0016', date: today, project: 'City Centre Mall Extension', company: 'City Centre Group', category: 'Retail/Mall', area: 20000, estimatedValue: 4000000, products: ['Metal Ceiling (Aluminium)', 'Open Cell Ceiling', 'Tube Baffle'], stage: 'New Lead', priority: 'High', source: 'Dealer/Distributor', state: 'Uttar Pradesh', city: 'Noida', pin: '201301', address: 'Sector 18, Noida', contacts: [{ name: 'Sandeep Gupta', designation: 'Project Manager', mobile: '9811098765', email: 'sandeep@citycentre.in', whatsapp: '9811098765' }], notes: 'Mall extension project. High-end aluminium ceiling and tube baffle for atrium. Quick decision expected.', assignedTo: 'USR-004', gpsLat: 28.5706, gpsLng: 77.3218 },
  ];

  const inquiries = [
    { id: 'INQ-001', leadId: 'LEAD-013', inquiryNo: 'SEPL/INQ/26/03/001', date: oneWeekAgo, project: 'Galaxy IT Tower', company: 'Galaxy Infotech', category: 'IT Park', area: 22000, estimatedValue: 4400000, products: ['Metal Ceiling (Aluminium)', 'Baffle/Linear System'], stage: 'Quotation Sent', state: 'Karnataka', city: 'Bengaluru', pin: '560066', address: 'Electronic City Phase 1', contacts: [{ name: 'Karthik Nair', designation: 'CEO/COO/CFO', mobile: '9845678901', email: 'karthik@galaxyinfo.com', whatsapp: '9845678901' }], assignedTo: 'USR-003', checklist: { brochureShared: true, brochureDate: oneWeekAgo, techSpecShared: true, techSpecDate: threeDaysAgo, sampleDispatched: false, colourCardShared: true, colourCardDate: threeDaysAgo, drawingShared: true, drawingDate: twoDaysAgo, siteVisitDone: true, siteVisitDate: oneWeekAgo, competitorComparison: true }, productLines: [{ productId: 'UP-AL-004', profile: 'U Shape Baffle 25*100*25 Alu', specs: 'Aluminium Panel with powder coating', colour: 'RAL 9010 Pure White', finish: 'Plain PC', gap: '50', metal: 'Aluminium', area: 15000, rate: 155, amount: 2325000 }, { productId: 'OCC-AL-001', profile: 'Open Cell 50*50mm Alu', specs: 'Aluminium open cell ceiling', colour: 'RAL 9006 Silver', finish: 'Plain PC', gap: '', metal: 'Aluminium', area: 7000, rate: 107, amount: 749000 }], expectedStartDate: '2026-04-15', expectedCompletionDate: '2026-07-30', urgency: 'Short Term', competitors: ['Hunter Douglas', 'Armstrong'], advantage: 'Better quality powder coating, faster delivery, local manufacturing', decisionCriterion: 'Quality', priority: 'High', source: 'Architect Reference' },
    { id: 'INQ-002', leadId: 'LEAD-001', inquiryNo: 'SEPL/INQ/26/03/002', date: threeDaysAgo, project: 'Gala Business Hub', company: 'Gala Developers Pvt Ltd', category: 'Corporate Office', area: 12000, estimatedValue: 2400000, products: ['Metal Ceiling (GI)', 'Baffle/Linear System'], stage: 'Quotation in Progress', state: 'Gujarat', city: 'Ahmedabad', pin: '380054', address: 'SG Highway, Near Judges Bungalow', contacts: [{ name: 'Rajesh Gala', designation: 'Owner/Director/MD', mobile: '9898123456', email: 'rajesh@galadevelopers.com', whatsapp: '9898123456' }, { name: 'Priya Mehta', designation: 'Architect', mobile: '9898234567', email: 'priya@designs.com', whatsapp: '9898234567' }], assignedTo: 'USR-003', checklist: { brochureShared: true, brochureDate: oneWeekAgo, techSpecShared: true, techSpecDate: threeDaysAgo, sampleDispatched: true, sampleDate: twoDaysAgo, sampleType: 'U Profile GI Wooden', colourCardShared: true, colourCardDate: threeDaysAgo, drawingShared: false, siteVisitDone: true, siteVisitDate: oneWeekAgo, competitorComparison: false }, productLines: [{ productId: 'UP-GS-004', profile: 'U Shape Baffle 25*100*25 GS', specs: '84C Galvanised Steel Panel with powder coating', colour: 'Wooden Teak', finish: 'Wooden', gap: '75', metal: 'GS', area: 8000, rate: 92, amount: 736000 }, { productId: 'LIT-GS-001', profile: 'Lay-In Tile 600*600mm GS 0.50mm', specs: 'GS Lay-In ceiling tile', colour: 'RAL 9010 Pure White', finish: 'Plain PC', gap: '', metal: 'GS', area: 4000, rate: 52, amount: 208000 }], expectedStartDate: '2026-05-01', expectedCompletionDate: '2026-08-15', urgency: 'Medium', competitors: ['Rockfon'], advantage: 'Wooden finish quality, local support, competitive pricing', decisionCriterion: 'Price', priority: 'High', source: 'Architect Reference' },
    { id: 'INQ-003', leadId: null, inquiryNo: 'SEPL/INQ/26/03/003', date: yesterday, project: 'Prestige Towers Lobby', company: 'Prestige Group', category: 'Corporate Office', area: 5000, estimatedValue: 1500000, products: ['Tube Baffle', 'Metal Ceiling (Aluminium)'], stage: 'Under Discussion', state: 'Karnataka', city: 'Bengaluru', pin: '560001', address: 'MG Road, Bengaluru', contacts: [{ name: 'Anand Kumar', designation: 'Interior Designer', mobile: '9845012345', email: 'anand@prestigegroup.com', whatsapp: '9845012345' }], assignedTo: 'USR-004', checklist: { brochureShared: true, brochureDate: yesterday, techSpecShared: false, sampleDispatched: false, colourCardShared: false, drawingShared: false, siteVisitDone: false, competitorComparison: false }, productLines: [{ productId: 'TB-AL-002', profile: 'Tube Baffle 50*50mm Alu', specs: 'Aluminium tube baffle ceiling', colour: 'Wooden Oak', finish: 'Wooden', gap: '50', metal: 'Aluminium', area: 3000, rate: 217, amount: 651000 }], expectedStartDate: '2026-06-01', expectedCompletionDate: '2026-09-30', urgency: 'Medium', competitors: ['Hunter Douglas'], advantage: 'Custom sizes available, faster delivery', decisionCriterion: 'Brand', priority: 'Medium', source: 'Direct Client Visit' },
    { id: 'INQ-004', leadId: null, inquiryNo: 'SEPL/INQ/26/03/004', date: twoWeeksAgo, project: 'Ahmedabad Airport T2', company: 'AAI', category: 'Airport/Metro/Railway', area: 60000, estimatedValue: 18000000, products: ['Metal Ceiling (Aluminium)', 'Baffle/Linear System', 'Facade System', 'Open Cell Ceiling'], stage: 'Negotiation', state: 'Gujarat', city: 'Ahmedabad', pin: '380004', address: 'Airport Road', contacts: [{ name: 'P.K. Verma', designation: 'Project Manager', mobile: '9879999888', email: 'pkverma@aai.aero', whatsapp: '9879999888' }], assignedTo: 'USR-003', checklist: { brochureShared: true, brochureDate: twoWeeksAgo, techSpecShared: true, techSpecDate: oneWeekAgo, sampleDispatched: true, sampleDate: oneWeekAgo, sampleType: 'Multiple profiles', colourCardShared: true, colourCardDate: oneWeekAgo, drawingShared: true, drawingDate: threeDaysAgo, siteVisitDone: true, siteVisitDate: twoWeeksAgo, competitorComparison: true }, productLines: [{ productId: 'UP-AL-004', profile: 'U Shape Baffle 25*100*25 Alu', specs: 'Aluminium Panel with powder coating', colour: 'RAL 9016 Traffic White', finish: 'Plain PC', gap: '75', metal: 'Aluminium', area: 30000, rate: 116, amount: 3480000 }, { productId: 'OCC-AL-001', profile: 'Open Cell 50*50mm Alu', specs: 'Aluminium open cell ceiling', colour: 'RAL 9006 Silver', finish: 'Plain PC', gap: '', metal: 'Aluminium', area: 15000, rate: 107, amount: 1605000 }], expectedStartDate: '2026-04-01', expectedCompletionDate: '2026-12-31', urgency: 'Short Term', competitors: ['Hunter Douglas', 'Armstrong', 'USG'], advantage: 'Local manufacturing, ISO certified, competitive large order pricing', decisionCriterion: 'Specification', priority: 'High', source: 'Tender/Government' },
    { id: 'INQ-005', leadId: null, inquiryNo: 'SEPL/INQ/26/03/005', date: threeDaysAgo, project: 'Radisson Hotel Renovation', company: 'Radisson Hotel Group', category: 'Hospitality/Hotel', area: 8000, estimatedValue: 2800000, products: ['Metal Ceiling (Aluminium)', 'Tube Baffle', 'Clip-In Tile System'], stage: 'Sample Stage', state: 'Maharashtra', city: 'Mumbai', pin: '400001', address: 'Nariman Point', contacts: [{ name: 'Rohan Deshmukh', designation: 'Purchase Manager', mobile: '9820567890', email: 'rohan@radisson.com', whatsapp: '9820567890' }], assignedTo: 'USR-004', checklist: { brochureShared: true, brochureDate: threeDaysAgo, techSpecShared: true, techSpecDate: yesterday, sampleDispatched: true, sampleDate: yesterday, sampleType: 'Tube Baffle Alu + Clip-In', colourCardShared: true, colourCardDate: threeDaysAgo, drawingShared: false, siteVisitDone: false, competitorComparison: true }, productLines: [], expectedStartDate: '2026-05-15', expectedCompletionDate: '2026-10-30', urgency: 'Medium', competitors: ['Armstrong', 'Boral'], advantage: 'Premium finish quality, hotel experience', decisionCriterion: 'Quality', priority: 'Medium', source: 'Interior Designer' },
  ];

  const followups = [
    { id: 'FU-001', leadId: 'LEAD-001', inquiryId: null, date: oneWeekAgo, time: '10:30', method: 'Phone Call', duration: 15, personSpoken: 'Rajesh Gala', notes: 'Discussed U Profile Baffle options. Client confirmed interested in wooden finish. Will send samples this week. Rajesh is the final decision maker.', outcome: 'Positive Progress', sentiment: 'Positive', nextDate: threeDaysAgo, nextTime: '14:00', nextMethod: 'In-Person Meeting', nextNotes: 'Visit site with samples', userId: 'USR-003' },
    { id: 'FU-002', leadId: 'LEAD-001', inquiryId: null, date: threeDaysAgo, time: '14:00', method: 'In-Person Meeting', duration: 45, personSpoken: 'Rajesh Gala', notes: 'Site visit completed. Showed samples to Rajesh and architect Priya. They loved the wooden teak finish. Discussed areas and quantities. Will send formal quotation.', outcome: 'Quote Requested', sentiment: 'Positive', nextDate: today, nextTime: '11:00', nextMethod: 'Phone Call', nextNotes: 'Follow up on quotation status', userId: 'USR-003' },
    { id: 'FU-003', leadId: 'LEAD-002', inquiryId: null, date: threeDaysAgo, time: '11:00', method: 'Phone Call', duration: 20, personSpoken: 'Kamlesh Shah', notes: 'Client comparing our rates with Armstrong. Need to provide competitive pricing. They are happy with quality but price is the main concern.', outcome: 'Competitor Comparison in Progress', sentiment: 'Neutral', nextDate: tomorrow, nextTime: '15:00', nextMethod: 'WhatsApp Message', nextNotes: 'Send revised rates', userId: 'USR-003' },
    { id: 'FU-004', leadId: 'LEAD-003', inquiryId: null, date: twoDaysAgo, time: '16:00', method: 'Video Call (Teams/Zoom)', duration: 30, personSpoken: 'Dr. Amit Patel', notes: 'Doctor needs antimicrobial coating confirmation. Will check with factory and send technical spec sheet. Budget discussion deferred to next meeting.', outcome: 'Sample/Brochure Requested', sentiment: 'Neutral', nextDate: tomorrow, nextTime: '10:00', nextMethod: 'Email', nextNotes: 'Send antimicrobial spec sheet', userId: 'USR-004' },
    { id: 'FU-005', leadId: 'LEAD-004', inquiryId: null, date: yesterday, time: '10:00', method: 'In-Person Meeting', duration: 60, personSpoken: 'Vikram Reddy', notes: 'Met with CEO Vikram and designer Sunita at their office. They confirmed budget of 90 lakhs. Want premium aluminium throughout. Showed catalogue and they selected U Profile and Open Cell. Will send quotation this week.', outcome: 'Positive Progress', sentiment: 'Positive', nextDate: dayAfter, nextTime: '11:00', nextMethod: 'Phone Call', nextNotes: 'Confirm quotation receipt', userId: 'USR-003' },
    { id: 'FU-006', leadId: null, inquiryId: 'INQ-004', date: twoDaysAgo, time: '14:00', method: 'In-Person Meeting', duration: 90, personSpoken: 'P.K. Verma', notes: 'Major negotiation meeting at AAI office. Discussed pricing for 60000 sqft. They want 8% discount on Aluminium rates. We offered 5%. Counter meeting scheduled. Government process is slow but order is confirmed if rates match.', outcome: 'Positive Progress', sentiment: 'Positive', nextDate: tomorrow, nextTime: '14:00', nextMethod: 'In-Person Meeting', nextNotes: 'Final rate negotiation', userId: 'USR-003' },
    { id: 'FU-007', leadId: null, inquiryId: 'INQ-001', date: yesterday, time: '11:30', method: 'Phone Call', duration: 10, personSpoken: 'Karthik Nair', notes: 'Karthik confirmed receipt of quotation. Reviewing with their architect. Expected decision in one week. Positive signals overall.', outcome: 'Positive Progress', sentiment: 'Positive', nextDate: dayAfter, nextTime: '15:00', nextMethod: 'Phone Call', nextNotes: 'Check decision status', userId: 'USR-003' },
    { id: 'FU-008', leadId: 'LEAD-005', inquiryId: null, date: yesterday, time: '16:00', method: 'WhatsApp Message', duration: 5, personSpoken: 'Suresh Jain', notes: 'Sent product brochure and wooden finish options via WhatsApp. Client will review and schedule site visit next week.', outcome: 'Sample/Brochure Requested', sentiment: 'Neutral', nextDate: dayAfter, nextTime: '10:00', nextMethod: 'Phone Call', nextNotes: 'Confirm if brochure reviewed', userId: 'USR-004' },
    { id: 'FU-009', leadId: 'LEAD-006', inquiryId: null, date: today, time: '09:30', method: 'Phone Call', duration: 12, personSpoken: 'Deepak Mehta', notes: 'Initial call to new lead. Client is in hurry to finalize vendor. Need to send rates by today. Competition from USG and local fabricator.', outcome: 'Positive Progress', sentiment: 'Positive', nextDate: today, nextTime: '16:00', nextMethod: 'Email', nextNotes: 'Send preliminary rates via email', userId: 'USR-005' },
    { id: 'FU-010', leadId: 'LEAD-011', inquiryId: null, date: twoDaysAgo, time: '11:00', method: 'Phone Call', duration: 15, personSpoken: 'Nilesh Prajapati', notes: 'Follow up on warehouse project. Client says they need 2 more weeks to finalize layout. Will call back after architect submits drawings.', outcome: 'Client Requested More Time', sentiment: 'Neutral', nextDate: dayAfter, nextTime: '11:00', nextMethod: 'Phone Call', nextNotes: 'Check layout finalization status', userId: 'USR-003' },
    { id: 'FU-011', leadId: null, inquiryId: 'INQ-005', date: yesterday, time: '14:00', method: 'Phone Call', duration: 20, personSpoken: 'Rohan Deshmukh', notes: 'Samples dispatched. Client wants to see installation at a similar hotel project. Need to arrange reference visit.', outcome: 'Sample/Brochure Requested', sentiment: 'Positive', nextDate: tomorrow, nextTime: '11:00', nextMethod: 'Phone Call', nextNotes: 'Arrange reference site visit', userId: 'USR-004' },
    // Additional followups for today
    { id: 'FU-012', leadId: 'LEAD-001', inquiryId: 'INQ-002', date: today, time: '11:00', method: 'Phone Call', duration: 0, personSpoken: 'Rajesh Gala', notes: '', outcome: '', sentiment: '', nextDate: '', nextTime: '', nextMethod: '', nextNotes: 'Follow up on quotation for Gala Business Hub', userId: 'USR-003', isPending: true },
  ];

  const quotations = [
    { id: 'QUO-001', quotationNo: 'SEPL/26/0326/001', inquiryId: 'INQ-001', date: twoDaysAgo, validUntil: dayAfter, client: 'Galaxy Infotech', clientAddress: 'Electronic City Phase 1, Bengaluru, Karnataka - 560066', siteLocation: 'Galaxy IT Tower, Electronic City', attn: 'Karthik Nair', ref: 'Quotation for Aluminium False Ceiling System to be Supplied and Installed', entity: 'SEPL', preparedBy: 'USR-003', approvedBy: '', status: 'Pending Approval', lineItems: [{ sn: 1, profile: 'U Shape Baffle 25*100*25 Alu', specs: 'Aluminium Panel with AkzoNobel powder coating', colour: 'RAL 9010 Pure White', finish: 'Plain PC', gap: '75mm', metal: 'Aluminium', area: 15000, rate: 116, amount: 1740000, notes: '' }, { sn: 2, profile: 'Open Cell 50*50mm Alu', specs: 'Aluminium open cell ceiling with powder coating', colour: 'RAL 9006 Silver', finish: 'Plain PC', gap: '', metal: 'Aluminium', area: 7000, rate: 107, amount: 749000, notes: '' }, { sn: 3, profile: 'Installation - Labour & Supervision', specs: 'Complete installation including labour, supervision, scaffolding', colour: '-', finish: '-', gap: '-', metal: '-', area: 22000, rate: 35, amount: 770000, notes: 'Includes all installation materials' }], subTotal: 3259000, discountPercent: 3, discountAmount: 97770, afterDiscount: 3161230, gstRate: 18, gstAmount: 569021, grandTotal: 3730251, terms: { quantities: true, gst: true, validity: true, transport: true, delivery: true, paymentText: '50% against Work Order, 40% against Delivery, 10% after Completion', noCash: true }, paymentTerms: [{ percent: 50, milestone: 'Against Work Order', remark: '' }, { percent: 40, milestone: 'Against Delivery', remark: 'Part/Tower wise against tax invoice' }, { percent: 10, milestone: 'After Completion', remark: 'Phase/Tower wise' }], scopeOfWork: [{ sn: 1, scope: 'Supply of Metal Ceiling Material', inScopeOf: 'Schepper', remark: 'As per approved specifications' }, { sn: 2, scope: 'Installation and Supervision', inScopeOf: 'Schepper', remark: 'Skilled labour provided' }, { sn: 3, scope: 'Civil/Structural Work', inScopeOf: 'Client', remark: 'RCC work, plastering, painting' }, { sn: 4, scope: 'Scaffolding at Site', inScopeOf: 'Schepper', remark: 'Included in installation cost' }, { sn: 5, scope: 'Electrical & HVAC Coordination', inScopeOf: 'Client', remark: 'Before ceiling installation' }], managerComment: '' },
    { id: 'QUO-002', quotationNo: 'SEPL/26/0326/002', inquiryId: 'INQ-004', date: oneWeekAgo, validUntil: threeDaysAgo, client: 'AAI', clientAddress: 'Airport Road, Ahmedabad, Gujarat - 380004', siteLocation: 'Ahmedabad Airport T2', attn: 'P.K. Verma', ref: 'Quotation for Aluminium False Ceiling & Open Cell System for Airport Terminal', entity: 'SMCPL', preparedBy: 'USR-003', approvedBy: 'USR-002', status: 'Approved', lineItems: [{ sn: 1, profile: 'U Shape Baffle 25*100*25 Alu', specs: 'Premium Aluminium with AkzoNobel Interpon D2000', colour: 'RAL 9016 Traffic White', finish: 'Plain PC', gap: '75mm', metal: 'Aluminium', area: 30000, rate: 116, amount: 3480000, notes: '' }, { sn: 2, profile: 'Open Cell 50*50mm Alu', specs: 'Aluminium open cell ceiling', colour: 'RAL 9006 Silver', finish: 'Plain PC', gap: '', metal: 'Aluminium', area: 15000, rate: 107, amount: 1605000, notes: '' }, { sn: 3, profile: 'Installation - Labour & Supervision', specs: 'Complete airport-grade installation', colour: '-', finish: '-', gap: '-', metal: '-', area: 45000, rate: 45, amount: 2025000, notes: 'Airport compliance standards' }], subTotal: 7110000, discountPercent: 5, discountAmount: 355500, afterDiscount: 6754500, gstRate: 18, gstAmount: 1215810, grandTotal: 7970310, terms: { quantities: true, gst: true, validity: true, transport: true, delivery: true, paymentText: '50% against Work Order, 40% against Delivery, 10% after Completion', noCash: true }, paymentTerms: [{ percent: 50, milestone: 'Against Work Order', remark: '' }, { percent: 40, milestone: 'Against Delivery', remark: 'Phase wise against tax invoice' }, { percent: 10, milestone: 'After Completion', remark: 'After final inspection' }], scopeOfWork: [{ sn: 1, scope: 'Supply of Metal Ceiling Material', inScopeOf: 'Schepper', remark: 'As per approved specifications' }, { sn: 2, scope: 'Installation and Supervision', inScopeOf: 'Schepper', remark: 'Airport-grade installation' }, { sn: 3, scope: 'Civil/Structural Work', inScopeOf: 'Client', remark: 'All civil work' }], managerComment: 'Approved. Good pricing for this volume. Proceed.' },
    { id: 'QUO-003', quotationNo: 'SEPL/26/0326/003', inquiryId: 'INQ-002', date: today, validUntil: '', client: 'Gala Developers Pvt Ltd', clientAddress: 'SG Highway, Near Judges Bungalow, Ahmedabad - 380054', siteLocation: 'Gala Business Hub', attn: 'Rajesh Gala', ref: 'Quotation for GI False Ceiling System to be Supplied and Installed', entity: 'SEPL', preparedBy: 'USR-003', approvedBy: '', status: 'Draft', lineItems: [{ sn: 1, profile: 'U Shape Baffle 25*100*25 GS', specs: 'Galvanised Steel Panel with wooden powder coating', colour: 'Wooden Teak', finish: 'Wooden', gap: '75mm', metal: 'GS', area: 8000, rate: 92, amount: 736000, notes: '' }], subTotal: 736000, discountPercent: 0, discountAmount: 0, afterDiscount: 736000, gstRate: 18, gstAmount: 132480, grandTotal: 868480, terms: { quantities: true, gst: true, validity: true, transport: true, delivery: true, paymentText: '50% against Work Order, 40% against Delivery, 10% after Completion', noCash: true }, paymentTerms: [{ percent: 50, milestone: 'Against Work Order', remark: '' }, { percent: 40, milestone: 'Against Delivery', remark: 'Against tax invoice' }, { percent: 10, milestone: 'After Completion', remark: '' }], scopeOfWork: [], managerComment: '' },
  ];

  const notifications = [
    { id: 'NOT-001', type: 'followup_due', title: 'Follow up with Gala Business Hub', message: 'Follow up with Gala Business Hub today at 11:00 AM (Phone Call)', userId: 'USR-003', linkType: 'lead', linkId: 'LEAD-001', read: false, createdAt: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 9, 0).toISOString() },
    { id: 'NOT-002', type: 'quotation_approve', title: 'Quotation pending approval', message: 'Quotation SEPL/26/0326/001 from Rahul Patel pending your approval', userId: 'USR-002', linkType: 'quotation', linkId: 'QUO-001', read: false, createdAt: twoDaysAgo + 'T10:00:00' },
    { id: 'NOT-003', type: 'quotation_approved', title: 'Quotation approved', message: 'Your quotation SEPL/26/0326/002 has been approved by Pooja Sharma', userId: 'USR-003', linkType: 'quotation', linkId: 'QUO-002', read: true, createdAt: oneWeekAgo + 'T14:00:00' },
    { id: 'NOT-004', type: 'lead_lost', title: 'Lead Lost: Platinum Mall Renovation', message: 'Lead Platinum Mall Renovation has been lost. Auto-assigned for review.', userId: 'USR-002', linkType: 'lead', linkId: 'LEAD-012', read: false, createdAt: oneWeekAgo + 'T16:00:00' },
    { id: 'NOT-005', type: 'kra_alert', title: 'KRA Alert - Weekly Target', message: 'You have created 8/15 leads this week. 7 more needed by Saturday.', userId: 'USR-004', linkType: null, linkId: null, read: false, createdAt: today + 'T08:00:00' },
    { id: 'NOT-006', type: 'new_inquiry', title: 'New Inquiry Created', message: 'Lead Galaxy IT Tower converted to Inquiry SEPL/INQ/26/03/001', userId: 'USR-003', linkType: 'inquiry', linkId: 'INQ-001', read: true, createdAt: oneWeekAgo + 'T10:30:00' },
    { id: 'NOT-007', type: 'followup_due', title: 'Follow up with Saffron Towers', message: 'Follow up with Saffron Towers Phase 2 tomorrow at 3:00 PM (WhatsApp)', userId: 'USR-003', linkType: 'lead', linkId: 'LEAD-002', read: false, createdAt: today + 'T09:00:00' },
    { id: 'NOT-008', type: 'lead_assigned', title: 'New Lead Assigned', message: 'New lead assigned: City Centre Mall Extension by Pooja Sharma', userId: 'USR-004', linkType: 'lead', linkId: 'LEAD-016', read: false, createdAt: today + 'T08:30:00' },
    { id: 'NOT-009', type: 'followup_overdue', title: 'OVERDUE: Green Valley Hospital', message: 'OVERDUE: Follow up with Green Valley Hospital was due 2 hours ago', userId: 'USR-004', linkType: 'lead', linkId: 'LEAD-003', read: false, createdAt: today + 'T12:00:00' },
    { id: 'NOT-010', type: 'missed_followup', title: 'Missed Followup', message: 'You missed the followup for Metro Mall Andheri scheduled at 4:00 PM', userId: 'USR-005', linkType: 'lead', linkId: 'LEAD-006', read: false, createdAt: yesterday + 'T17:00:00' },
  ];

  const geoHistory = users.filter(u => u.role !== 'VIEWER').map(u => ({
    userId: u.id, timestamp: new Date(now - Math.random() * 900000).toISOString(),
    lat: 23.0225 + (Math.random() - 0.5) * 0.05, lng: 72.5714 + (Math.random() - 0.5) * 0.05,
    address: 'Ahmedabad, Gujarat', accuracy: Math.floor(Math.random() * 20) + 5
  }));

  const auditLog = [
    { id: 'AUD-001', userId: 'USR-003', action: 'lead.create', record: 'LEAD-015', details: 'Created lead: Skyline Residences', timestamp: today + 'T09:15:00', location: 'Ahmedabad, Gujarat' },
    { id: 'AUD-002', userId: 'USR-003', action: 'followup.create', record: 'FU-005', details: 'Logged followup for TechPark One', timestamp: yesterday + 'T10:30:00', location: 'Hyderabad, Telangana' },
    { id: 'AUD-003', userId: 'USR-002', action: 'quotation.approve', record: 'QUO-002', details: 'Approved quotation for AAI Airport', timestamp: oneWeekAgo + 'T14:15:00', location: 'Ahmedabad, Gujarat' },
    { id: 'AUD-004', userId: 'USR-004', action: 'lead.update', record: 'LEAD-012', details: 'Marked lead as Lost: Platinum Mall', timestamp: oneWeekAgo + 'T16:00:00', location: 'Ahmedabad, Gujarat' },
    { id: 'AUD-005', userId: 'USR-003', action: 'inquiry.create', record: 'INQ-001', details: 'Created inquiry from lead: Galaxy IT Tower', timestamp: oneWeekAgo + 'T10:30:00', location: 'Ahmedabad, Gujarat' },
  ];

  const settings = {
    kra: { leadsPerWeek: 15, minFollowupsPerWeek: 5, minFollowupsBeforeLoss: 5, maxDaysBetweenFollowups: 7, quotationApprovalThreshold: 500000, officeHoursStart: '10:00', officeHoursEnd: '18:30' },
    company: { name: 'Schepper Enterprise Pvt Ltd', altName: 'Schepper Metal Ceilings Pvt Ltd', gstIn: '24ABECS1405M1ZG', cin: 'U74999GJ2020PTC115326', address: '408, 4th Floor, Sivanta One Business Park, Nr. Hotel Fortune Landmark, Usmanpura, Ahmedabad - 380013, Gujarat, India', phone: '9574590247', email: 'info@schepper.in', website: 'www.schepper.in', bankName: 'ICICI Bank', bankAccount: '231105000512', bankIfsc: 'ICIC0002311', chequeName: 'Schepper Enterprise Pvt Ltd' },
    templates: {
      followupReminder: 'Hi {{name}}, this is a reminder to follow up with {{project}} on {{date}} at {{time}}. - Schepper CRM',
      leadAssignment: 'Hi {{name}}, a new lead has been assigned to you: {{project}} ({{company}}). Please contact {{contact}} at {{phone}}. - Schepper CRM',
      quotationShared: 'Dear {{contact}}, please find attached our quotation {{quotationNo}} for {{project}}. Valid until {{validDate}}. For queries, contact {{salesPerson}} at {{salesPhone}}. - Schepper',
    }
  };

  return { users, leads, inquiries, followups, quotations, notifications, geoHistory, auditLog, settings, products: [...PRODUCT_MASTER_DATA] };
};


// ==================== CONTEXTS ====================
const AuthContext = createContext(null);
const AppContext = createContext(null);

// ==================== REUSABLE COMPONENTS ====================
const Toast = ({ toasts, removeToast }) => (
  <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
    {toasts.map(t => (
      <div key={t.id} className={`px-4 py-3 rounded-lg shadow-lg text-white text-sm flex items-center gap-2 animate-fade-in min-w-72 ${t.type === 'success' ? 'bg-emerald-600' : t.type === 'error' ? 'bg-red-600' : t.type === 'warning' ? 'bg-amber-600' : 'bg-blue-600'}`}>
        {t.type === 'success' ? <CheckCircle size={16} /> : t.type === 'error' ? <XCircle size={16} /> : t.type === 'warning' ? <AlertTriangle size={16} /> : <Info size={16} />}
        <span className="flex-1">{t.message}</span>
        <button onClick={() => removeToast(t.id)} className="opacity-70 hover:opacity-100"><X size={14} /></button>
      </div>
    ))}
  </div>
);

const Modal = ({ isOpen, onClose, title, children, size = 'md' }) => {
  if (!isOpen) return null;
  const sizeClasses = { sm: 'max-w-md', md: 'max-w-2xl', lg: 'max-w-4xl', xl: 'max-w-6xl', full: 'max-w-[95vw]' };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/50" />
      <div className={`relative bg-white rounded-xl shadow-2xl w-full ${sizeClasses[size]} max-h-[90vh] flex flex-col`} onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-900">{title}</h2>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-gray-100"><X size={20} /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-6">{children}</div>
      </div>
    </div>
  );
};

const Badge = ({ children, color = 'gray', className = '' }) => {
  const colors = {
    gray: 'bg-gray-100 text-gray-800', orange: 'bg-orange-100 text-orange-800',
    green: 'bg-green-100 text-green-800', red: 'bg-red-100 text-red-800',
    blue: 'bg-blue-100 text-blue-800', yellow: 'bg-yellow-100 text-yellow-800',
    purple: 'bg-purple-100 text-purple-800', emerald: 'bg-emerald-100 text-emerald-800',
  };
  return <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${colors[color] || colors.gray} ${className}`}>{children}</span>;
};

const EmptyState = ({ icon: Icon, title, message, action, onAction }) => (
  <div className="flex flex-col items-center justify-center py-16 text-center">
    <div className="w-16 h-16 rounded-full bg-orange-50 flex items-center justify-center mb-4">
      <Icon size={32} className="text-orange-400" />
    </div>
    <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
    <p className="text-gray-500 mb-6 max-w-sm">{message}</p>
    {action && <button onClick={onAction} className="px-6 py-2 bg-[#E67817] text-white rounded-lg hover:bg-[#C45F0A] font-medium">{action}</button>}
  </div>
);

const StatsCard = ({ icon: Icon, label, value, trend, trendUp, subtext, borderColor = 'border-l-orange-500' }) => (
  <div className={`bg-white rounded-xl shadow-md p-5 border-l-4 ${borderColor}`}>
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm text-gray-500 mb-1">{label}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
        {subtext && <p className="text-xs text-gray-500 mt-1">{subtext}</p>}
      </div>
      <div className="flex flex-col items-end gap-2">
        <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center">
          <Icon size={20} className="text-[#E67817]" />
        </div>
        {trend !== undefined && (
          <span className={`text-xs font-semibold flex items-center gap-1 ${trendUp ? 'text-emerald-600' : 'text-red-600'}`}>
            {trendUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />} {trend}
          </span>
        )}
      </div>
    </div>
  </div>
);

const Pagination = ({ total, page, perPage, onPageChange, onPerPageChange }) => {
  const totalPages = Math.ceil(total / perPage);
  if (total === 0) return null;
  return (
    <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200">
      <div className="flex items-center gap-2 text-sm text-gray-600">
        <span>Show</span>
        <select value={perPage} onChange={e => onPerPageChange(Number(e.target.value))} className="border rounded px-2 py-1">
          {[10, 20, 50].map(n => <option key={n} value={n}>{n}</option>)}
        </select>
        <span>of {total}</span>
      </div>
      <div className="flex items-center gap-1">
        <button onClick={() => onPageChange(page - 1)} disabled={page <= 1} className="p-1 rounded hover:bg-gray-100 disabled:opacity-30"><ChevronLeft size={18} /></button>
        {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
          const p = totalPages <= 5 ? i + 1 : page <= 3 ? i + 1 : page >= totalPages - 2 ? totalPages - 4 + i : page - 2 + i;
          return <button key={p} onClick={() => onPageChange(p)} className={`w-8 h-8 rounded text-sm font-medium ${p === page ? 'bg-[#E67817] text-white' : 'hover:bg-gray-100 text-gray-700'}`}>{p}</button>;
        })}
        <button onClick={() => onPageChange(page + 1)} disabled={page >= totalPages} className="p-1 rounded hover:bg-gray-100 disabled:opacity-30"><ChevronRight size={18} /></button>
      </div>
    </div>
  );
};

const ConfirmDialog = ({ isOpen, onClose, onConfirm, title, message, confirmText = 'Confirm', danger = false }) => (
  <Modal isOpen={isOpen} onClose={onClose} title={title} size="sm">
    <p className="text-gray-600 mb-6">{message}</p>
    <div className="flex justify-end gap-3">
      <button onClick={onClose} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">Cancel</button>
      <button onClick={onConfirm} className={`px-4 py-2 rounded-lg text-white font-medium ${danger ? 'bg-red-600 hover:bg-red-700' : 'bg-[#E67817] hover:bg-[#C45F0A]'}`}>{confirmText}</button>
    </div>
  </Modal>
);


// ==================== LOGIN SCREEN ====================
const LoginScreen = ({ onLogin, toast }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [gpsStatus, setGpsStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setError('');
    if (!email || !password) { setError('Please enter both email and password'); return; }
    setLoading(true);
    // Simulate GPS check
    setGpsStatus('requesting');
    setTimeout(() => {
      setGpsStatus('granted');
      const officeHours = isOfficeHours();
      onLogin(email, password, { lat: 23.0225, lng: 72.5714, address: 'Ahmedabad, Gujarat' }, officeHours);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-orange-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="bg-gradient-to-r from-[#E67817] to-[#C45F0A] p-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
              <span className="text-[#E67817] font-bold text-xl">S</span>
            </div>
            <h1 className="text-3xl font-bold text-white tracking-wider">SCHEPPER</h1>
          </div>
          <p className="text-orange-100 text-sm">Metal False Ceiling & Exterior Elevation Systems</p>
        </div>
        <div className="p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">Sign in to CRM</h2>
          {error && <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm flex items-center gap-2"><AlertCircle size={16} />{error}</div>}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email / Username</label>
              <div className="relative">
                <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" value={email} onChange={e => setEmail(e.target.value)} placeholder="admin@schepper.in" className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none" onKeyDown={e => e.key === 'Enter' && handleLogin()} />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter password" className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none" onKeyDown={e => e.key === 'Enter' && handleLogin()} />
                <button onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <button onClick={handleLogin} disabled={loading} className="w-full py-3 bg-gradient-to-r from-[#E67817] to-[#C45F0A] text-white rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2">
              {loading ? <RefreshCw size={18} className="animate-spin" /> : <LogOut size={18} />}
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </div>
          {gpsStatus === 'requesting' && <div className="mt-4 text-center text-sm text-gray-500 flex items-center justify-center gap-2"><MapPin size={14} className="text-orange-500 animate-pulse" /> Requesting GPS access...</div>}
          <div className="mt-6 p-3 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-500 text-center">Demo: admin@schepper.in / Schepper@2025</p>
          </div>
        </div>
      </div>
    </div>
  );
};


// ==================== SIDEBAR NAVIGATION ====================
const Sidebar = ({ activeTab, setActiveTab, currentUser, sidebarOpen, setSidebarOpen, notifications, leads, quotations }) => {
  const pendingLeads = leads.filter(l => l.stage === 'New Lead').length;
  const pendingQuotations = quotations.filter(q => q.status === 'Pending Approval').length;
  const unreadNotifs = notifications.filter(n => !n.read && n.userId === currentUser.id).length;
  const isAdmin = ['SUPER_ADMIN', 'ADMIN'].includes(currentUser.role);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'leads', label: 'Leads', icon: Clipboard, badge: pendingLeads || null },
    { id: 'inquiries', label: 'Inquiries', icon: FileSearch },
    { id: 'quotations', label: 'Quotations', icon: FileText, badge: currentUser.role === 'MANAGER' ? pendingQuotations : null },
    { id: 'directory', label: 'Directory', icon: Phone },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    ...(isAdmin ? [{ id: 'admin', label: 'Admin Panel', icon: Settings }] : []),
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: unreadNotifs || null },
    { id: 'profile', label: 'My Profile', icon: User },
  ];

  return (
    <>
      {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}
      <aside className={`fixed top-0 left-0 z-40 h-full bg-white border-r border-gray-200 shadow-lg transition-transform duration-300 w-64 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#E67817] to-[#C45F0A] rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <div>
              <h1 className="font-bold text-gray-900 text-lg tracking-wide">SCHEPPER</h1>
              <p className="text-xs text-gray-500">B2B Sales CRM</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg">
            <div className="w-9 h-9 bg-[#E67817] rounded-full flex items-center justify-center text-white text-sm font-bold">{currentUser.avatar}</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{currentUser.name}</p>
              <div className="flex items-center gap-1">
                <Badge color="orange">{currentUser.role.replace('_', ' ')}</Badge>
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" title="GPS Active" />
              </div>
            </div>
          </div>
        </div>
        <nav className="p-2 space-y-1 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 180px)' }}>
          {navItems.map(item => (
            <button key={item.id} onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === item.id ? 'bg-[#FFF3E8] text-[#E67817]' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}>
              <item.icon size={18} />
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge && <span className="bg-[#E67817] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{item.badge}</span>}
            </button>
          ))}
        </nav>
      </aside>
    </>
  );
};

// ==================== HEADER BAR ====================
const Header = ({ activeTab, currentUser, onMenuClick, notifications, onSearch, onLogout }) => {
  const [showNotifs, setShowNotifs] = useState(false);
  const [showUser, setShowUser] = useState(false);
  const unreadCount = notifications.filter(n => !n.read && n.userId === currentUser.id).length;
  const userNotifs = notifications.filter(n => n.userId === currentUser.id).slice(0, 5);
  const tabLabels = { dashboard: 'Dashboard', leads: 'Leads', inquiries: 'Inquiries', quotations: 'Quotations', directory: 'Directory', reports: 'Reports', admin: 'Admin Panel', notifications: 'Notifications', profile: 'My Profile' };

  return (
    <header className="bg-gradient-to-r from-[#E67817] to-[#C45F0A] text-white px-4 py-3 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="lg:hidden p-1 hover:bg-white/20 rounded"><Menu size={22} /></button>
        <div className="flex items-center gap-2 text-sm">
          <Home size={14} /><ChevronRight size={12} /><span className="font-medium">{tabLabels[activeTab] || activeTab}</span>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={onSearch} className="p-2 hover:bg-white/20 rounded-lg"><Search size={18} /></button>
        <div className="relative">
          <button onClick={() => { setShowNotifs(!showNotifs); setShowUser(false); }} className="p-2 hover:bg-white/20 rounded-lg relative">
            <Bell size={18} />
            {unreadCount > 0 && <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{unreadCount}</span>}
          </button>
          {showNotifs && (
            <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-200 z-50">
              <div className="p-3 border-b border-gray-200 flex justify-between items-center">
                <h3 className="font-semibold text-gray-900 text-sm">Notifications</h3>
                <span className="text-xs text-orange-600 cursor-pointer">Mark All Read</span>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {userNotifs.length === 0 ? <p className="p-4 text-center text-gray-500 text-sm">No notifications</p> :
                  userNotifs.map(n => (
                    <div key={n.id} className={`p-3 border-b border-gray-50 hover:bg-gray-50 cursor-pointer ${!n.read ? 'bg-orange-50/50' : ''}`}>
                      <p className="text-sm text-gray-900">{n.title}</p>
                      <p className="text-xs text-gray-500 mt-1">{timeAgo(n.createdAt)}</p>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
        <div className="flex items-center gap-1">
          <MapPin size={14} className="text-green-300" />
          <Wifi size={14} className="text-green-300" />
        </div>
        <div className="relative">
          <button onClick={() => { setShowUser(!showUser); setShowNotifs(false); }} className="flex items-center gap-2 px-2 py-1 hover:bg-white/20 rounded-lg">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-[#E67817] text-sm font-bold">{currentUser.avatar}</div>
          </button>
          {showUser && (
            <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-200 z-50 py-2">
              <div className="px-4 py-2 border-b border-gray-100">
                <p className="text-sm font-medium text-gray-900">{currentUser.name}</p>
                <p className="text-xs text-gray-500">{currentUser.email}</p>
              </div>
              <button onClick={onLogout} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"><LogOut size={14} /> Sign Out</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};


// ==================== DASHBOARD ====================
const Dashboard = ({ leads, inquiries, quotations, followups, users, currentUser, setActiveTab }) => {
  const thisMonth = new Date().getMonth();
  const thisMonthLeads = leads.filter(l => new Date(l.date).getMonth() === thisMonth);
  const convertedLeads = leads.filter(l => l.stage === 'Converted' || l.stage === 'Won');
  const quotationsSent = quotations.filter(q => q.status !== 'Draft');
  const ordersWon = [...leads.filter(l => l.stage === 'Won'), ...inquiries.filter(i => i.stage === 'Won')];
  const activePipeline = inquiries.filter(i => !['Won', 'Lost', 'On Hold'].includes(i.stage));
  const pipelineValue = activePipeline.reduce((s, i) => s + (i.estimatedValue || 0), 0);
  const today = new Date().toISOString().split('T')[0];
  const todayFollowups = followups.filter(f => f.nextDate === today || f.isPending);

  const funnelData = [
    { name: 'Leads', value: leads.length, fill: '#E67817' },
    { name: 'Inquiries', value: inquiries.length, fill: '#F59E0B' },
    { name: 'Quotations', value: quotations.length, fill: '#C45F0A' },
    { name: 'Won', value: ordersWon.length, fill: '#10B981' },
  ];

  const sourceData = LEAD_SOURCES.slice(0, 8).map((s, i) => ({
    name: s.length > 15 ? s.slice(0, 15) + '..' : s,
    value: leads.filter(l => l.source === s).length || Math.floor(Math.random() * 5) + 1,
  })).filter(d => d.value > 0);

  const monthlyData = [
    { month: 'Oct', leads: 12, target: 15 }, { month: 'Nov', leads: 18, target: 15 },
    { month: 'Dec', leads: 14, target: 15 }, { month: 'Jan', leads: 20, target: 15 },
    { month: 'Feb', leads: 16, target: 15 }, { month: 'Mar', leads: thisMonthLeads.length || 8, target: 15 },
  ];

  const teamData = users.filter(u => u.role === 'SALES_EXEC').map(u => ({
    name: u.name.split(' ')[0],
    leads: leads.filter(l => l.assignedTo === u.id).length,
    inquiries: inquiries.filter(i => i.assignedTo === u.id).length,
    quotations: quotations.filter(q => q.preparedBy === u.id).length,
  }));

  const recentActivity = [
    { icon: '🟢', text: `${users[2]?.name} created lead — Skyline Residences, Ahmedabad`, time: '15 min ago' },
    { icon: '📄', text: `${users[2]?.name} drafted quotation for Gala Business Hub`, time: '1 hr ago' },
    { icon: '📞', text: `${users[4]?.name} logged followup — Metro Mall Andheri`, time: '2 hrs ago' },
    { icon: '✅', text: `${users[1]?.name} approved quotation SEPL/26/0326/002`, time: '1 day ago' },
    { icon: '🔵', text: `${users[2]?.name} converted Galaxy IT Tower to inquiry`, time: '1 week ago' },
    { icon: '🔴', text: `${users[3]?.name} marked Platinum Mall as Lost`, time: '1 week ago' },
    { icon: '📋', text: `${users[3]?.name} created lead — City Centre Mall Extension`, time: '2 hrs ago' },
    { icon: '💬', text: `${users[3]?.name} sent WhatsApp to Royal Heritage Hotel`, time: '3 hrs ago' },
  ];

  const kraData = users.filter(u => u.role === 'SALES_EXEC').map(u => {
    const userLeads = leads.filter(l => l.assignedTo === u.id && new Date(l.date) > new Date(Date.now() - 7 * 86400000)).length;
    const userFollowups = followups.filter(f => f.userId === u.id && new Date(f.date) > new Date(Date.now() - 7 * 86400000)).length;
    const pct = Math.round((userLeads / 15) * 100);
    return { name: u.name, target: 15, achieved: userLeads, pct, followups: userFollowups, quotations: quotations.filter(q => q.preparedBy === u.id).length, status: pct >= 80 ? 'On Track' : pct >= 50 ? 'At Risk' : 'Behind' };
  });

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatsCard icon={Clipboard} label="Leads This Month" value={thisMonthLeads.length} trend="+12%" trendUp={true} subtext="vs last month" />
        <StatsCard icon={TrendingUp} label="Converted to Inquiry" value={convertedLeads.length} trend={`${leads.length ? Math.round(convertedLeads.length/leads.length*100) : 0}%`} trendUp={true} subtext="conversion rate" borderColor="border-l-blue-500" />
        <StatsCard icon={FileText} label="Quotations Sent" value={quotationsSent.length} subtext={formatCurrency(quotationsSent.reduce((s,q)=>s+q.grandTotal,0))} borderColor="border-l-purple-500" />
        <StatsCard icon={Award} label="Orders Won" value={ordersWon.length} trend="65%" trendUp={true} subtext="win rate" borderColor="border-l-green-500" />
        <StatsCard icon={DollarSign} label="Revenue Pipeline" value={formatCurrency(pipelineValue)} subtext={`${activePipeline.length} active inquiries`} borderColor="border-l-emerald-500" />
        <StatsCard icon={PhoneCall} label="Followups Due Today" value={todayFollowups.length} subtext={todayFollowups.length > 0 ? 'Action needed' : 'All clear'} borderColor={todayFollowups.length > 0 ? 'border-l-amber-500' : 'border-l-green-500'} />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-md p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Lead Funnel</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={funnelData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis type="category" dataKey="name" width={80} />
              <Tooltip formatter={(v) => [v, 'Count']} />
              <Bar dataKey="value" radius={[0, 6, 6, 0]}>
                {funnelData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-xl shadow-md p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Lead Sources</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={sourceData} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                {sourceData.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-xl shadow-md p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Monthly Performance vs Target</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="leads" stroke="#E67817" strokeWidth={2} name="Actual Leads" />
              <Line type="monotone" dataKey="target" stroke="#9CA3AF" strokeDasharray="5 5" strokeWidth={2} name="Target" />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-xl shadow-md p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Team Performance</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={teamData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="leads" fill="#E67817" name="Leads" radius={[4,4,0,0]} />
              <Bar dataKey="inquiries" fill="#F59E0B" name="Inquiries" radius={[4,4,0,0]} />
              <Bar dataKey="quotations" fill="#3B82F6" name="Quotations" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Followups */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-md">
          <div className="px-5 py-4 border-b border-gray-200 flex justify-between items-center">
            <h3 className="text-sm font-semibold text-gray-900">Today's Follow-ups</h3>
            <Badge color="orange">{todayFollowups.length} pending</Badge>
          </div>
          <div className="overflow-x-auto">
            {todayFollowups.length === 0 ? <div className="p-8 text-center text-gray-500 text-sm">No follow-ups due today</div> :
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  {['Client/Project', 'Stage', 'Exec', 'Time', 'Method', 'Action'].map(h => <th key={h} className="px-4 py-2 text-left text-xs font-semibold text-gray-500 uppercase">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {todayFollowups.map(f => {
                  const lead = leads.find(l => l.id === f.leadId);
                  const inquiry = inquiries.find(i => i.id === f.inquiryId);
                  const record = lead || inquiry;
                  const exec = users.find(u => u.id === f.userId);
                  return (
                    <tr key={f.id} className="border-b border-gray-50 hover:bg-orange-50/50">
                      <td className="px-4 py-3 text-sm font-medium text-gray-900">{record?.project || 'Unknown'}</td>
                      <td className="px-4 py-3"><span className={`rounded-full px-2 py-1 text-xs font-semibold ${getStageColor(record?.stage)}`}>{record?.stage}</span></td>
                      <td className="px-4 py-3 text-sm text-gray-600">{exec?.name?.split(' ')[0]}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{formatTime(f.nextTime || f.time)}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{f.nextMethod || f.method}</td>
                      <td className="px-4 py-3"><button className="px-3 py-1 bg-[#E67817] text-white text-xs rounded-lg hover:bg-[#C45F0A]">Start</button></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>}
          </div>
        </div>

        {/* Activity Feed */}
        <div className="bg-white rounded-xl shadow-md">
          <div className="px-5 py-4 border-b border-gray-200">
            <h3 className="text-sm font-semibold text-gray-900">Recent Activity</h3>
          </div>
          <div className="p-4 space-y-3 max-h-96 overflow-y-auto">
            {recentActivity.map((a, i) => (
              <div key={i} className="flex items-start gap-3 text-sm">
                <span className="text-lg">{a.icon}</span>
                <div className="flex-1">
                  <p className="text-gray-700">{a.text}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* KRA Scorecard */}
      <div className="bg-white rounded-xl shadow-md">
        <div className="px-5 py-4 border-b border-gray-200">
          <h3 className="text-sm font-semibold text-gray-900">KRA Scorecard — Current Week</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                {['User', 'Target Leads', 'Achieved', '%', 'Followups Done', 'Quotations', 'Status'].map(h => <th key={h} className="px-4 py-2 text-left text-xs font-semibold text-gray-500 uppercase">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {kraData.map(k => (
                <tr key={k.name} className="border-b border-gray-50 hover:bg-orange-50/50">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{k.name}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{k.target}</td>
                  <td className="px-4 py-3 text-sm font-semibold text-gray-900">{k.achieved}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${k.pct >= 80 ? 'bg-green-500' : k.pct >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{ width: `${Math.min(k.pct, 100)}%` }} />
                      </div>
                      <span className="text-xs text-gray-600">{k.pct}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">{k.followups}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{k.quotations}</td>
                  <td className="px-4 py-3">
                    <Badge color={k.status === 'On Track' ? 'green' : k.status === 'At Risk' ? 'yellow' : 'red'}>{k.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};


// ==================== LEAD MANAGEMENT ====================
const LeadManagement = ({ leads, setLeads, users, currentUser, followups, setFollowups, inquiries, setInquiries, notifications, setNotifications, addToast, auditLog, setAuditLog }) => {
  const [view, setView] = useState('card');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(null);
  const [showFollowupModal, setShowFollowupModal] = useState(null);
  const [showLostModal, setShowLostModal] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStage, setFilterStage] = useState('');
  const [filterPriority, setFilterPriority] = useState('');
  const [filterSource, setFilterSource] = useState('');
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  const filteredLeads = useMemo(() => {
    return leads.filter(l => {
      if (searchTerm) {
        const s = searchTerm.toLowerCase();
        if (!(l.project?.toLowerCase().includes(s) || l.company?.toLowerCase().includes(s) || l.city?.toLowerCase().includes(s) || l.contacts?.[0]?.name?.toLowerCase().includes(s) || l.contacts?.[0]?.mobile?.includes(s))) return false;
      }
      if (filterStage && l.stage !== filterStage) return false;
      if (filterPriority && l.priority !== filterPriority) return false;
      if (filterSource && l.source !== filterSource) return false;
      if (currentUser.role === 'SALES_EXEC' && l.assignedTo !== currentUser.id) return false;
      return true;
    }).sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [leads, searchTerm, filterStage, filterPriority, filterSource, currentUser]);

  const paginatedLeads = filteredLeads.slice((page - 1) * perPage, page * perPage);

  const handleConvertToInquiry = (lead) => {
    const newInquiry = {
      id: generateId('INQ'), inquiryNo: `SEPL/INQ/26/03/${(inquiries.length + 1).toString().padStart(3, '0')}`,
      leadId: lead.id, date: new Date().toISOString().split('T')[0], project: lead.project,
      company: lead.company, category: lead.category, area: lead.area, estimatedValue: lead.estimatedValue,
      products: lead.products, stage: 'Under Discussion', state: lead.state, city: lead.city,
      pin: lead.pin, address: lead.address, contacts: lead.contacts, assignedTo: lead.assignedTo,
      checklist: {}, productLines: [], expectedStartDate: '', expectedCompletionDate: '',
      urgency: 'Medium', competitors: [], advantage: '', decisionCriterion: '', priority: lead.priority, source: lead.source
    };
    setInquiries(prev => [...prev, newInquiry]);
    setLeads(prev => prev.map(l => l.id === lead.id ? { ...l, stage: 'Converted' } : l));
    addToast('Lead converted to Inquiry successfully!', 'success');
  };

  return (
    <div className="space-y-4">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="relative flex-1 max-w-md">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} placeholder="Search leads..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none" />
          </div>
          <select value={filterStage} onChange={e => setFilterStage(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 outline-none">
            <option value="">All Stages</option>
            {LEAD_STAGES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <select value={filterPriority} onChange={e => setFilterPriority(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 outline-none hidden sm:block">
            <option value="">All Priority</option>
            <option value="High">High</option><option value="Medium">Medium</option><option value="Low">Low</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex border border-gray-300 rounded-lg overflow-hidden">
            <button onClick={() => setView('card')} className={`p-2 ${view === 'card' ? 'bg-[#E67817] text-white' : 'text-gray-600 hover:bg-gray-50'}`}><Grid size={16} /></button>
            <button onClick={() => setView('table')} className={`p-2 ${view === 'table' ? 'bg-[#E67817] text-white' : 'text-gray-600 hover:bg-gray-50'}`}><List size={16} /></button>
          </div>
          <button onClick={() => addToast('CSV Export simulated', 'info')} className="px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-1"><Download size={14} /> Export</button>
          <button onClick={() => setShowCreateModal(true)} className="px-4 py-2 bg-[#E67817] text-white rounded-lg text-sm font-medium hover:bg-[#C45F0A] flex items-center gap-1"><Plus size={16} /> New Lead</button>
        </div>
      </div>

      {/* Lead Cards / Table */}
      {filteredLeads.length === 0 ? <EmptyState icon={Clipboard} title="No leads found" message="Start by creating a new lead or adjust your filters." action="+ New Lead" onAction={() => setShowCreateModal(true)} /> :
      view === 'card' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {paginatedLeads.map(lead => {
            const exec = users.find(u => u.id === lead.assignedTo);
            const leadFollowups = followups.filter(f => f.leadId === lead.id);
            const lastFollowup = leadFollowups.sort((a,b) => new Date(b.date) - new Date(a.date))[0];
            return (
              <div key={lead.id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow border border-gray-100 overflow-hidden cursor-pointer" onClick={() => setShowDetailModal(lead)}>
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-gray-900 text-sm leading-tight">{lead.project}</h3>
                    <Badge color={lead.priority === 'High' ? 'red' : lead.priority === 'Medium' ? 'yellow' : 'green'}>{lead.priority}</Badge>
                  </div>
                  <p className="text-xs text-gray-500 mb-1">{lead.company}</p>
                  <p className="text-xs text-gray-500 flex items-center gap-1 mb-3"><MapPin size={11} />{lead.city}, {lead.state}</p>
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${getStageColor(lead.stage)}`}>{lead.stage}</span>
                    {lead.products?.slice(0, 2).map((p, i) => <span key={i} className="bg-gray-100 text-gray-600 rounded px-1.5 py-0.5 text-xs">{p.split(' ')[0]}</span>)}
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                    <span className="flex items-center gap-1"><User size={11} />{lead.contacts?.[0]?.name}</span>
                    <span className="font-semibold text-gray-900">{formatCurrency(lead.estimatedValue)}</span>
                  </div>
                  {lastFollowup && <p className="text-xs text-gray-400">Last followup: {timeAgo(lastFollowup.date)}</p>}
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                    <span className="flex items-center gap-1 text-xs text-gray-500">
                      <div className="w-5 h-5 bg-orange-100 rounded-full flex items-center justify-center text-orange-700 text-xs font-bold">{exec?.avatar}</div>
                      {exec?.name?.split(' ')[0]}
                    </span>
                    <div className="flex items-center gap-1">
                      <button onClick={e => { e.stopPropagation(); setShowFollowupModal(lead); }} className="px-2 py-1 text-xs text-[#E67817] hover:bg-orange-50 rounded" title="Add Followup"><PhoneCall size={12} /></button>
                      {['Quote Requested', 'Budget Discussion', 'Follow-up Active'].includes(lead.stage) && lead.stage !== 'Converted' &&
                        <button onClick={e => { e.stopPropagation(); handleConvertToInquiry(lead); }} className="px-2 py-1 text-xs text-green-600 hover:bg-green-50 rounded"><CheckCircle size={12} /></button>}
                      {!['Won', 'Lost', 'Converted'].includes(lead.stage) &&
                        <button onClick={e => { e.stopPropagation(); setShowLostModal(lead); }} className="px-2 py-1 text-xs text-red-600 hover:bg-red-50 rounded"><XCircle size={12} /></button>}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 sticky top-0">
                <tr>
                  {['Lead No', 'Project', 'Company', 'City', 'Stage', 'Priority', 'Value', 'Assigned', 'Date', 'Actions'].map(h => <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase whitespace-nowrap">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {paginatedLeads.map(lead => {
                  const exec = users.find(u => u.id === lead.assignedTo);
                  return (
                    <tr key={lead.id} className="border-b border-gray-50 hover:bg-orange-50/30 cursor-pointer" onClick={() => setShowDetailModal(lead)}>
                      <td className="px-4 py-3 text-xs text-gray-500 font-mono">{lead.leadNo}</td>
                      <td className="px-4 py-3 text-sm font-medium text-gray-900">{lead.project}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{lead.company}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{lead.city}</td>
                      <td className="px-4 py-3"><span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${getStageColor(lead.stage)}`}>{lead.stage}</span></td>
                      <td className="px-4 py-3"><Badge color={lead.priority === 'High' ? 'red' : lead.priority === 'Medium' ? 'yellow' : 'green'}>{lead.priority}</Badge></td>
                      <td className="px-4 py-3 text-sm font-semibold text-gray-900">{formatCurrency(lead.estimatedValue)}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{exec?.name?.split(' ')[0]}</td>
                      <td className="px-4 py-3 text-xs text-gray-500">{formatDate(lead.date)}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <button onClick={e => { e.stopPropagation(); setShowFollowupModal(lead); }} className="p-1 hover:bg-orange-50 rounded text-[#E67817]"><PhoneCall size={14} /></button>
                          <button onClick={e => { e.stopPropagation(); setShowDetailModal(lead); }} className="p-1 hover:bg-gray-100 rounded text-gray-500"><Eye size={14} /></button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <Pagination total={filteredLeads.length} page={page} perPage={perPage} onPageChange={setPage} onPerPageChange={p => { setPerPage(p); setPage(1); }} />
        </div>
      )}
      {view === 'card' && <Pagination total={filteredLeads.length} page={page} perPage={perPage} onPageChange={setPage} onPerPageChange={p => { setPerPage(p); setPage(1); }} />}

      {/* Create Lead Modal */}
      {showCreateModal && <LeadCreateWizard onClose={() => setShowCreateModal(false)} leads={leads} setLeads={setLeads} users={users} currentUser={currentUser} addToast={addToast} followups={followups} setFollowups={setFollowups} />}

      {/* Lead Detail Modal */}
      {showDetailModal && (
        <Modal isOpen={true} onClose={() => setShowDetailModal(null)} title={showDetailModal.project} size="lg">
          <LeadDetail lead={showDetailModal} users={users} followups={followups} leads={leads} setLeads={setLeads} addToast={addToast} setShowFollowupModal={setShowFollowupModal} setShowDetailModal={setShowDetailModal} onConvert={handleConvertToInquiry} />
        </Modal>
      )}

      {/* Followup Modal */}
      {showFollowupModal && (
        <Modal isOpen={true} onClose={() => setShowFollowupModal(null)} title={`Log Followup — ${showFollowupModal.project}`} size="lg">
          <FollowupForm record={showFollowupModal} onClose={() => setShowFollowupModal(null)} followups={followups} setFollowups={setFollowups} currentUser={currentUser} addToast={addToast} />
        </Modal>
      )}

      {/* Lost Lead Modal */}
      {showLostModal && (
        <Modal isOpen={true} onClose={() => setShowLostModal(null)} title="Mark Lead as Lost" size="sm">
          <LostLeadForm lead={showLostModal} onClose={() => setShowLostModal(null)} setLeads={setLeads} users={users} currentUser={currentUser} notifications={notifications} setNotifications={setNotifications} addToast={addToast} followups={followups} />
        </Modal>
      )}
    </div>
  );
};


// ==================== LEAD CREATE WIZARD ====================
const LeadCreateWizard = ({ onClose, leads, setLeads, users, currentUser, addToast, followups, setFollowups }) => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    project: '', company: '', category: '', area: '', estimatedValue: '', products: [],
    stage: 'New Lead', priority: 'Medium', source: '', state: '', city: '', pin: '',
    address: '', gpsLat: null, gpsLng: null,
    contacts: [{ name: '', designation: '', mobile: '', alternateMobile: '', email: '', whatsappSame: true }],
    notes: '', followupDate: '', followupTime: '', followupMethod: '', followupNotes: '',
    assignedTo: currentUser.role === 'SALES_EXEC' ? currentUser.id : '',
  });
  const [errors, setErrors] = useState({});
  const [aiResult, setAiResult] = useState(null);

  const updateForm = (field, value) => setForm(prev => ({ ...prev, [field]: value }));
  const cities = form.state ? (STATE_CITIES[form.state] || ['Other']) : [];

  const toggleProduct = (p) => {
    setForm(prev => ({
      ...prev,
      products: prev.products.includes(p) ? prev.products.filter(x => x !== p) : [...prev.products, p]
    }));
  };

  const addContact = () => {
    if (form.contacts.length < 10) {
      setForm(prev => ({ ...prev, contacts: [...prev.contacts, { name: '', designation: '', mobile: '', alternateMobile: '', email: '', whatsappSame: true }] }));
    }
  };

  const updateContact = (idx, field, value) => {
    setForm(prev => ({
      ...prev,
      contacts: prev.contacts.map((c, i) => i === idx ? { ...c, [field]: value } : c)
    }));
  };

  const removeContact = (idx) => {
    if (form.contacts.length > 1) {
      setForm(prev => ({ ...prev, contacts: prev.contacts.filter((_, i) => i !== idx) }));
    }
  };

  const runAI = () => {
    const result = aiParseNotes(form.notes);
    if (result) setAiResult(result);
    else addToast('Please enter more detailed notes for AI analysis', 'warning');
  };

  const validate = () => {
    const errs = {};
    if (step === 1) {
      if (!form.project) errs.project = 'Project name is required';
      if (!form.company) errs.company = 'Company name is required';
      if (!form.category) errs.category = 'Category is required';
      if (!form.area) errs.area = 'Area is required';
      if (form.products.length === 0) errs.products = 'Select at least one product';
      if (!form.source) errs.source = 'Lead source is required';
    }
    if (step === 2) {
      if (!form.state) errs.state = 'State is required';
      if (!form.city) errs.city = 'City is required';
    }
    if (step === 3) {
      if (!form.contacts[0]?.name) errs.contactName = 'Primary contact name is required';
      if (!form.contacts[0]?.mobile || form.contacts[0].mobile.length !== 10) errs.contactMobile = 'Valid 10-digit mobile is required';
    }
    if (step === 4) {
      if (!form.followupDate) errs.followupDate = 'Next followup date is required';
      if (!form.followupTime) errs.followupTime = 'Next followup time is required';
      if (!form.followupMethod) errs.followupMethod = 'Followup method is required';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => { if (validate()) setStep(s => s + 1); };

  const handleSubmit = () => {
    if (!validate()) return;
    const newLead = {
      id: generateId('LEAD'),
      leadNo: generateLeadNo(leads.length),
      date: new Date().toISOString().split('T')[0],
      ...form,
      area: Number(form.area),
      estimatedValue: Number(form.estimatedValue) || Number(form.area) * 200,
      contacts: form.contacts.filter(c => c.name || c.mobile).map(c => ({
        ...c, whatsapp: c.whatsappSame ? c.mobile : c.alternateMobile || c.mobile
      })),
    };
    setLeads(prev => [...prev, newLead]);

    // Create followup record
    if (form.followupDate) {
      const newFollowup = {
        id: generateId('FU'), leadId: newLead.id, inquiryId: null,
        date: new Date().toISOString().split('T')[0], time: new Date().toTimeString().slice(0, 5),
        method: 'Phone Call', duration: 0, personSpoken: form.contacts[0]?.name || '',
        notes: form.notes || 'Initial lead creation', outcome: 'Positive Progress', sentiment: 'Neutral',
        nextDate: form.followupDate, nextTime: form.followupTime, nextMethod: form.followupMethod,
        nextNotes: form.followupNotes, userId: form.assignedTo || currentUser.id, isPending: true
      };
      setFollowups(prev => [...prev, newFollowup]);
    }

    addToast(`Lead ${newLead.leadNo} created successfully!`, 'success');
    onClose();
  };

  const stepProgress = Math.round((step / 4) * 100);

  return (
    <Modal isOpen={true} onClose={onClose} title="Create New Lead" size="lg">
      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          {[1, 2, 3, 4].map(s => (
            <div key={s} className="flex items-center gap-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${s <= step ? 'bg-[#E67817] text-white' : 'bg-gray-200 text-gray-500'}`}>{s}</div>
              <span className="text-xs text-gray-600 hidden sm:block">{['Project', 'Location', 'Contacts', 'Followup'][s-1]}</span>
            </div>
          ))}
        </div>
        <div className="w-full h-1.5 bg-gray-200 rounded-full">
          <div className="h-full bg-[#E67817] rounded-full transition-all" style={{ width: `${stepProgress}%` }} />
        </div>
      </div>

      {/* Step 1: Project Details */}
      {step === 1 && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Project Name <span className="text-orange-500">*</span></label>
              <input type="text" value={form.project} onChange={e => updateForm('project', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none" placeholder="e.g., Gala Business Hub" />
              {errors.project && <p className="text-red-500 text-xs mt-1">{errors.project}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Company Name <span className="text-orange-500">*</span></label>
              <input type="text" value={form.company} onChange={e => updateForm('company', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none" placeholder="e.g., Gala Developers Pvt Ltd" />
              {errors.company && <p className="text-red-500 text-xs mt-1">{errors.company}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Project Category <span className="text-orange-500">*</span></label>
              <select value={form.category} onChange={e => updateForm('category', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none">
                <option value="">Select Category</option>
                {PROJECT_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Approx Area (Sq.ft) <span className="text-orange-500">*</span></label>
              <input type="number" value={form.area} onChange={e => updateForm('area', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none" placeholder="e.g., 12000" />
              {errors.area && <p className="text-red-500 text-xs mt-1">{errors.area}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Estimated Value (₹)</label>
              <input type="number" value={form.estimatedValue} onChange={e => updateForm('estimatedValue', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none" placeholder="Auto-calculated or manual" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Lead Source <span className="text-orange-500">*</span></label>
              <select value={form.source} onChange={e => updateForm('source', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none">
                <option value="">Select Source</option>
                {LEAD_SOURCES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              {errors.source && <p className="text-red-500 text-xs mt-1">{errors.source}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Stage</label>
              <select value={form.stage} onChange={e => updateForm('stage', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none">
                {LEAD_STAGES.filter(s => !['Converted', 'Won', 'Lost'].includes(s)).map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Priority <span className="text-orange-500">*</span></label>
              <div className="flex gap-3">
                {['High', 'Medium', 'Low'].map(p => (
                  <label key={p} className={`flex items-center gap-2 px-3 py-2 rounded-lg border cursor-pointer text-sm ${form.priority === p ? 'border-orange-500 bg-orange-50' : 'border-gray-200'}`}>
                    <input type="radio" name="priority" value={p} checked={form.priority === p} onChange={e => updateForm('priority', e.target.value)} className="hidden" />
                    <span className={`w-2 h-2 rounded-full ${p === 'High' ? 'bg-red-500' : p === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'}`} />
                    {p}
                  </label>
                ))}
              </div>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Products Required <span className="text-orange-500">*</span></label>
            <div className="flex flex-wrap gap-2">
              {PRODUCT_OPTIONS.map(p => (
                <button key={p} onClick={() => toggleProduct(p)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${form.products.includes(p) ? 'bg-[#E67817] text-white border-[#E67817]' : 'bg-white text-gray-700 border-gray-300 hover:border-orange-300'}`}>
                  {p}
                </button>
              ))}
            </div>
            {errors.products && <p className="text-red-500 text-xs mt-1">{errors.products}</p>}
          </div>
        </div>
      )}

      {/* Step 2: Location */}
      {step === 2 && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">State <span className="text-orange-500">*</span></label>
              <select value={form.state} onChange={e => { updateForm('state', e.target.value); updateForm('city', ''); }} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none">
                <option value="">Select State</option>
                {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              {errors.state && <p className="text-red-500 text-xs mt-1">{errors.state}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">City <span className="text-orange-500">*</span></label>
              <select value={form.city} onChange={e => updateForm('city', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none" disabled={!form.state}>
                <option value="">Select City</option>
                {cities.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">PIN Code</label>
              <input type="text" value={form.pin} onChange={e => { if (e.target.value.length <= 6 && /^\d*$/.test(e.target.value)) updateForm('pin', e.target.value); }} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none" placeholder="6-digit PIN" maxLength={6} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">GPS Tag</label>
              <button onClick={() => { updateForm('gpsLat', 23.0225 + (Math.random()-0.5)*0.02); updateForm('gpsLng', 72.5714 + (Math.random()-0.5)*0.02); addToast('Location tagged: ' + (form.city || 'Ahmedabad') + ', ' + (form.state || 'Gujarat'), 'success'); }} className="px-4 py-2 border border-orange-300 rounded-lg text-sm text-[#E67817] hover:bg-orange-50 flex items-center gap-2">
                <MapPin size={14} /> Tag Current Location
              </button>
              {form.gpsLat && <p className="text-xs text-green-600 mt-1">Location tagged: {form.city || 'Ahmedabad'}, {form.state || 'Gujarat'}</p>}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Site Address / Landmark</label>
            <textarea value={form.address} onChange={e => updateForm('address', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none" rows={3} placeholder="Enter site address" />
          </div>
        </div>
      )}

      {/* Step 3: Contacts */}
      {step === 3 && (
        <div className="space-y-4">
          {form.contacts.map((contact, idx) => (
            <div key={idx} className="border border-gray-200 rounded-lg p-4 relative">
              {idx > 0 && <button onClick={() => removeContact(idx)} className="absolute top-2 right-2 p-1 text-red-400 hover:text-red-600"><X size={16} /></button>}
              <h4 className="text-sm font-semibold text-gray-700 mb-3">Contact Person {idx + 1} {idx === 0 && <span className="text-orange-500">(Primary)</span>}</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Name {idx === 0 && <span className="text-orange-500">*</span>}</label>
                  <input type="text" value={contact.name} onChange={e => updateContact(idx, 'name', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none" />
                  {idx === 0 && errors.contactName && <p className="text-red-500 text-xs mt-1">{errors.contactName}</p>}
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Designation</label>
                  <select value={contact.designation} onChange={e => updateContact(idx, 'designation', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none">
                    <option value="">Select</option>
                    {DESIGNATIONS.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Mobile (+91) {idx === 0 && <span className="text-orange-500">*</span>}</label>
                  <input type="text" value={contact.mobile} onChange={e => { if (e.target.value.length <= 10 && /^\d*$/.test(e.target.value)) updateContact(idx, 'mobile', e.target.value); }} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none" placeholder="10-digit number" maxLength={10} />
                  {idx === 0 && errors.contactMobile && <p className="text-red-500 text-xs mt-1">{errors.contactMobile}</p>}
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Email</label>
                  <input type="email" value={contact.email} onChange={e => updateContact(idx, 'email', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none" placeholder="email@example.com" />
                </div>
              </div>
              <label className="flex items-center gap-2 mt-2 text-xs text-gray-600">
                <input type="checkbox" checked={contact.whatsappSame} onChange={e => updateContact(idx, 'whatsappSame', e.target.checked)} className="rounded border-gray-300 text-orange-600 focus:ring-orange-500" />
                WhatsApp same as mobile
              </label>
            </div>
          ))}
          {form.contacts.length < 10 && (
            <button onClick={addContact} className="px-4 py-2 border-2 border-dashed border-gray-300 rounded-lg text-sm text-gray-500 hover:border-orange-300 hover:text-[#E67817] w-full flex items-center justify-center gap-2">
              <Plus size={14} /> Add Another Contact Person
            </button>
          )}
        </div>
      )}

      {/* Step 4: Notes & Followup */}
      {step === 4 && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Discussion / Notes from First Meeting</label>
            <textarea value={form.notes} onChange={e => updateForm('notes', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none" rows={4} placeholder="Enter detailed notes from the meeting (minimum 50 characters recommended)" />
            <div className="flex justify-between items-center mt-2">
              <span className="text-xs text-gray-400">{form.notes.length} characters</span>
              <button onClick={runAI} className="px-3 py-1.5 bg-purple-50 text-purple-700 rounded-lg text-xs font-medium hover:bg-purple-100 flex items-center gap-1"><Zap size={12} /> Categorize with AI</button>
            </div>
            {aiResult && (
              <div className="mt-3 p-3 bg-purple-50 rounded-lg border border-purple-100">
                <h5 className="text-xs font-semibold text-purple-800 mb-2">AI Analysis:</h5>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div><span className="text-gray-500">Sentiment:</span> <Badge color={aiResult.sentiment === 'Positive' ? 'green' : aiResult.sentiment === 'Negative' ? 'red' : 'yellow'}>{aiResult.sentiment}</Badge></div>
                  <div><span className="text-gray-500">Budget:</span> <Badge color={aiResult.budgetSignal === 'High' ? 'green' : 'yellow'}>{aiResult.budgetSignal}</Badge></div>
                  <div><span className="text-gray-500">Timeline:</span> <Badge color="blue">{aiResult.timelineSignal}</Badge></div>
                  <div><span className="text-gray-500">Decision Maker:</span> <Badge color={aiResult.decisionMaker === 'Yes' ? 'green' : 'yellow'}>{aiResult.decisionMaker}</Badge></div>
                </div>
                {aiResult.competitorMentioned.length > 0 && <p className="text-xs text-red-600 mt-2">Competitors: {aiResult.competitorMentioned.join(', ')}</p>}
                {aiResult.actionItems.length > 0 && <div className="mt-2"><p className="text-xs text-gray-600 font-medium">Action Items:</p>{aiResult.actionItems.map((a,i) => <p key={i} className="text-xs text-gray-600">• {a}</p>)}</div>}
              </div>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Follow-up Date <span className="text-orange-500">*</span></label>
              <input type="date" value={form.followupDate} onChange={e => updateForm('followupDate', e.target.value)} min={new Date().toISOString().split('T')[0]} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none" />
              {errors.followupDate && <p className="text-red-500 text-xs mt-1">{errors.followupDate}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Follow-up Time <span className="text-orange-500">*</span></label>
              <input type="time" value={form.followupTime} onChange={e => updateForm('followupTime', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none" />
              {errors.followupTime && <p className="text-red-500 text-xs mt-1">{errors.followupTime}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Follow-up Method <span className="text-orange-500">*</span></label>
              <select value={form.followupMethod} onChange={e => updateForm('followupMethod', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none">
                <option value="">Select Method</option>
                {FOLLOWUP_METHODS.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
              {errors.followupMethod && <p className="text-red-500 text-xs mt-1">{errors.followupMethod}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Assigned To</label>
              <select value={form.assignedTo} onChange={e => updateForm('assignedTo', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none" disabled={currentUser.role === 'SALES_EXEC'}>
                <option value="">Select</option>
                {users.filter(u => u.role === 'SALES_EXEC').map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Notes for Next Followup</label>
            <textarea value={form.followupNotes} onChange={e => updateForm('followupNotes', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none" rows={2} placeholder="What to discuss in the next followup" />
          </div>
          <div className="p-3 bg-blue-50 rounded-lg text-xs text-blue-700 flex items-center gap-2">
            <Bell size={14} /> Reminder will be auto-set for 1 hour before followup time
          </div>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200">
        <button onClick={() => step > 1 ? setStep(s => s - 1) : onClose()} className="px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-1">
          <ArrowLeft size={14} /> {step > 1 ? 'Previous' : 'Cancel'}
        </button>
        {step < 4 ? (
          <button onClick={handleNext} className="px-6 py-2 bg-[#E67817] text-white rounded-lg text-sm font-medium hover:bg-[#C45F0A] flex items-center gap-1">
            Next <ArrowRight size={14} />
          </button>
        ) : (
          <button onClick={handleSubmit} className="px-6 py-2 bg-[#E67817] text-white rounded-lg text-sm font-medium hover:bg-[#C45F0A] flex items-center gap-1">
            <Check size={14} /> Create Lead
          </button>
        )}
      </div>
    </Modal>
  );
};


// ==================== LEAD DETAIL ====================
const LeadDetail = ({ lead, users, followups, leads, setLeads, addToast, setShowFollowupModal, setShowDetailModal, onConvert }) => {
  const [tab, setTab] = useState('info');
  const exec = users.find(u => u.id === lead.assignedTo);
  const leadFollowups = followups.filter(f => f.leadId === lead.id).sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div>
      <div className="flex gap-2 mb-4 border-b border-gray-200 overflow-x-auto">
        {['info', 'contacts', 'followups', 'timeline'].map(t => (
          <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 text-sm font-medium border-b-2 whitespace-nowrap ${tab === t ? 'border-[#E67817] text-[#E67817]' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
            {t === 'info' ? 'Lead Info' : t === 'contacts' ? 'Contacts' : t === 'followups' ? 'Followup History' : 'Timeline'}
          </button>
        ))}
      </div>

      {tab === 'info' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div><p className="text-xs text-gray-500">Lead No</p><p className="text-sm font-medium font-mono">{lead.leadNo}</p></div>
            <div><p className="text-xs text-gray-500">Date</p><p className="text-sm font-medium">{formatDate(lead.date)}</p></div>
            <div><p className="text-xs text-gray-500">Stage</p><span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${getStageColor(lead.stage)}`}>{lead.stage}</span></div>
            <div><p className="text-xs text-gray-500">Priority</p><Badge color={lead.priority === 'High' ? 'red' : lead.priority === 'Medium' ? 'yellow' : 'green'}>{lead.priority}</Badge></div>
            <div><p className="text-xs text-gray-500">Company</p><p className="text-sm font-medium">{lead.company}</p></div>
            <div><p className="text-xs text-gray-500">Category</p><p className="text-sm font-medium">{lead.category}</p></div>
            <div><p className="text-xs text-gray-500">Location</p><p className="text-sm font-medium">{lead.city}, {lead.state}</p></div>
            <div><p className="text-xs text-gray-500">Area</p><p className="text-sm font-medium">{lead.area?.toLocaleString('en-IN')} Sq.ft</p></div>
            <div><p className="text-xs text-gray-500">Estimated Value</p><p className="text-sm font-bold text-[#E67817]">{formatCurrency(lead.estimatedValue)}</p></div>
            <div><p className="text-xs text-gray-500">Source</p><p className="text-sm font-medium">{lead.source}</p></div>
            <div><p className="text-xs text-gray-500">Assigned To</p><p className="text-sm font-medium">{exec?.name}</p></div>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Products Required</p>
            <div className="flex flex-wrap gap-1">{lead.products?.map((p, i) => <Badge key={i} color="orange">{p}</Badge>)}</div>
          </div>
          {lead.notes && <div><p className="text-xs text-gray-500 mb-1">Notes</p><p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">{lead.notes}</p></div>}
          <div className="flex gap-2 pt-4 border-t">
            <button onClick={() => setShowFollowupModal(lead)} className="px-4 py-2 bg-[#E67817] text-white rounded-lg text-sm font-medium hover:bg-[#C45F0A] flex items-center gap-1"><PhoneCall size={14} /> Add Followup</button>
            {['Quote Requested', 'Budget Discussion', 'Follow-up Active'].includes(lead.stage) && lead.stage !== 'Converted' &&
              <button onClick={() => { onConvert(lead); setShowDetailModal(null); }} className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 flex items-center gap-1"><CheckCircle size={14} /> Convert to Inquiry</button>}
          </div>
        </div>
      )}

      {tab === 'contacts' && (
        <div className="space-y-3">
          {lead.contacts?.map((c, i) => (
            <div key={i} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-semibold text-gray-900">{c.name}</h4>
                  {c.designation && <Badge color="blue" className="mt-1">{c.designation}</Badge>}
                </div>
                <div className="flex gap-1">
                  <a href={`tel:+91${c.mobile}`} className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100"><PhoneCall size={14} /></a>
                  <a href={`https://wa.me/91${c.mobile}`} target="_blank" rel="noreferrer" className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100"><MessageSquare size={14} /></a>
                  {c.email && <a href={`mailto:${c.email}`} className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100"><Mail size={14} /></a>}
                </div>
              </div>
              <div className="mt-2 text-sm text-gray-600">
                <p>Mobile: {formatPhone(c.mobile)}</p>
                {c.email && <p>Email: {c.email}</p>}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'followups' && (
        <div className="space-y-3">
          {leadFollowups.length === 0 ? <EmptyState icon={PhoneCall} title="No followups yet" message="Add your first followup to start tracking." /> :
            leadFollowups.map(f => (
              <div key={f.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Badge color="blue">{f.method}</Badge>
                    <span className="text-xs text-gray-500">{formatDate(f.date)} at {formatTime(f.time)}</span>
                  </div>
                  {f.sentiment && <Badge color={f.sentiment === 'Positive' ? 'green' : f.sentiment === 'Negative' ? 'red' : 'yellow'}>{f.sentiment}</Badge>}
                </div>
                <p className="text-sm text-gray-700">{f.notes}</p>
                {f.outcome && <p className="text-xs text-gray-500 mt-2">Outcome: {f.outcome}</p>}
                {f.nextDate && <p className="text-xs text-orange-600 mt-1">Next: {formatDate(f.nextDate)} at {formatTime(f.nextTime)} — {f.nextMethod}</p>}
              </div>
            ))
          }
        </div>
      )}

      {tab === 'timeline' && (
        <div className="relative pl-6 space-y-4">
          <div className="absolute left-2 top-0 bottom-0 w-0.5 bg-gray-200" />
          {[
            { date: lead.date, text: `Lead created: ${lead.project}`, color: 'bg-blue-500' },
            ...leadFollowups.map(f => ({ date: f.date, text: `${f.method}: ${f.notes?.slice(0, 60)}...`, color: 'bg-orange-500' })),
            ...(lead.stage === 'Converted' ? [{ date: lead.date, text: 'Converted to Inquiry', color: 'bg-green-500' }] : []),
            ...(lead.stage === 'Lost' ? [{ date: lead.date, text: `Lost: ${lead.lossReason}`, color: 'bg-red-500' }] : []),
          ].sort((a, b) => new Date(b.date) - new Date(a.date)).map((event, i) => (
            <div key={i} className="relative flex items-start gap-3">
              <div className={`absolute -left-4 w-3 h-3 rounded-full ${event.color} ring-4 ring-white`} />
              <div>
                <p className="text-sm text-gray-700">{event.text}</p>
                <p className="text-xs text-gray-400">{formatDate(event.date)}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ==================== FOLLOWUP FORM ====================
const FollowupForm = ({ record, onClose, followups, setFollowups, currentUser, addToast }) => {
  const [form, setForm] = useState({
    date: new Date().toISOString().split('T')[0], time: new Date().toTimeString().slice(0, 5),
    method: '', duration: '', personSpoken: record.contacts?.[0]?.name || '', notes: '',
    outcome: '', nextDate: '', nextTime: '', nextMethod: '', nextNotes: ''
  });
  const [errors, setErrors] = useState({});
  const [aiResult, setAiResult] = useState(null);

  const handleSubmit = () => {
    const errs = {};
    if (!form.method) errs.method = 'Required';
    if (!form.notes || form.notes.length < 30) errs.notes = 'Minimum 30 characters required';
    if (!form.nextDate) errs.nextDate = 'Next followup date is required';
    if (!form.nextTime) errs.nextTime = 'Required';
    if (!form.nextMethod) errs.nextMethod = 'Required';
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const newFollowup = {
      id: generateId('FU'),
      leadId: record.id?.startsWith('LEAD') ? record.id : null,
      inquiryId: record.id?.startsWith('INQ') ? record.id : null,
      ...form, duration: Number(form.duration) || 0,
      sentiment: aiResult?.sentiment || 'Neutral',
      userId: currentUser.id
    };
    setFollowups(prev => [...prev, newFollowup]);
    addToast('Followup logged successfully!', 'success');
    setTimeout(() => addToast(`WhatsApp reminder scheduled for ${formatDate(form.nextDate)} at ${formatTime(form.nextTime)}`, 'info'), 1000);
    onClose();
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Date</label>
          <input type="date" value={form.date} onChange={e => setForm(p => ({...p, date: e.target.value}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-orange-500" />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Time</label>
          <input type="time" value={form.time} onChange={e => setForm(p => ({...p, time: e.target.value}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-orange-500" />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Method <span className="text-orange-500">*</span></label>
          <select value={form.method} onChange={e => setForm(p => ({...p, method: e.target.value}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-orange-500">
            <option value="">Select</option>
            {FOLLOWUP_METHODS.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
          {errors.method && <p className="text-red-500 text-xs mt-1">{errors.method}</p>}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Duration (minutes)</label>
          <input type="number" value={form.duration} onChange={e => setForm(p => ({...p, duration: e.target.value}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-orange-500" />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Person Spoken To</label>
          <select value={form.personSpoken} onChange={e => setForm(p => ({...p, personSpoken: e.target.value}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-orange-500">
            <option value="">Select</option>
            {record.contacts?.map((c, i) => <option key={i} value={c.name}>{c.name} ({c.designation})</option>)}
          </select>
        </div>
      </div>
      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">Discussion Notes <span className="text-orange-500">*</span></label>
        <textarea value={form.notes} onChange={e => setForm(p => ({...p, notes: e.target.value}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-orange-500" rows={3} placeholder="Detailed notes from the discussion (min 30 chars)" />
        <div className="flex justify-between mt-1">
          <span className="text-xs text-gray-400">{form.notes.length}/30 chars</span>
          <button onClick={() => { const r = aiParseNotes(form.notes); if (r) setAiResult(r); }} className="text-xs text-purple-600 hover:text-purple-800 flex items-center gap-1"><Zap size={10} /> AI Smart Notes</button>
        </div>
        {errors.notes && <p className="text-red-500 text-xs mt-1">{errors.notes}</p>}
        {aiResult && (
          <div className="mt-2 p-2 bg-purple-50 rounded-lg text-xs">
            <div className="flex gap-2 flex-wrap">
              <span>Sentiment: <Badge color={aiResult.sentiment === 'Positive' ? 'green' : aiResult.sentiment === 'Negative' ? 'red' : 'yellow'}>{aiResult.sentiment}</Badge></span>
              {aiResult.actionItems.length > 0 && <span>Actions: {aiResult.actionItems.length}</span>}
            </div>
          </div>
        )}
      </div>
      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">Outcome</label>
        <select value={form.outcome} onChange={e => setForm(p => ({...p, outcome: e.target.value}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-orange-500">
          <option value="">Select Outcome</option>
          {FOLLOWUP_OUTCOMES.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      </div>
      <div className="border-t pt-4">
        <h4 className="text-sm font-semibold text-gray-700 mb-3">Next Follow-up (Mandatory)</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Date <span className="text-orange-500">*</span></label>
            <input type="date" value={form.nextDate} onChange={e => setForm(p => ({...p, nextDate: e.target.value}))} min={new Date().toISOString().split('T')[0]} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-orange-500" />
            {errors.nextDate && <p className="text-red-500 text-xs mt-1">{errors.nextDate}</p>}
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Time <span className="text-orange-500">*</span></label>
            <input type="time" value={form.nextTime} onChange={e => setForm(p => ({...p, nextTime: e.target.value}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-orange-500" />
            {errors.nextTime && <p className="text-red-500 text-xs mt-1">{errors.nextTime}</p>}
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Method <span className="text-orange-500">*</span></label>
            <select value={form.nextMethod} onChange={e => setForm(p => ({...p, nextMethod: e.target.value}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-orange-500">
              <option value="">Select</option>
              {FOLLOWUP_METHODS.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
            {errors.nextMethod && <p className="text-red-500 text-xs mt-1">{errors.nextMethod}</p>}
          </div>
        </div>
      </div>
      <div className="flex justify-end gap-3 pt-4 border-t">
        <button onClick={onClose} className="px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50">Cancel</button>
        <button onClick={handleSubmit} className="px-6 py-2 bg-[#E67817] text-white rounded-lg text-sm font-medium hover:bg-[#C45F0A]">Save Followup</button>
      </div>
    </div>
  );
};

// ==================== LOST LEAD FORM ====================
const LostLeadForm = ({ lead, onClose, setLeads, users, currentUser, notifications, setNotifications, addToast, followups }) => {
  const [reason, setReason] = useState('');
  const [comment, setComment] = useState('');
  const leadFollowups = followups.filter(f => f.leadId === lead.id);

  const handleSubmit = () => {
    if (!reason) { addToast('Please select a loss reason', 'error'); return; }
    if (leadFollowups.length < 5) {
      addToast(`Warning: Only ${leadFollowups.length}/5 followups logged. Consider doing more followups before marking as lost.`, 'warning');
    }
    const manager = users.find(u => u.id === (users.find(u2 => u2.id === lead.assignedTo)?.reportingManager));
    setLeads(prev => prev.map(l => l.id === lead.id ? { ...l, stage: 'Lost', lossReason: reason, lossComment: comment } : l));
    if (manager) {
      setNotifications(prev => [...prev, {
        id: generateId('NOT'), type: 'lead_lost', title: `Lead Lost: ${lead.project}`,
        message: `Lead ${lead.project} has been lost. Reason: ${reason}. Auto-assigned for review.`,
        userId: manager.id, linkType: 'lead', linkId: lead.id, read: false, createdAt: new Date().toISOString()
      }]);
    }
    addToast('Lead marked as Lost', 'warning');
    onClose();
  };

  return (
    <div className="space-y-4">
      {leadFollowups.length < 5 && (
        <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-yellow-800 flex items-center gap-2">
          <AlertTriangle size={16} /> Only {leadFollowups.length}/5 minimum followups logged. Are you sure?
        </div>
      )}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Loss Reason <span className="text-orange-500">*</span></label>
        <select value={reason} onChange={e => setReason(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none">
          <option value="">Select Reason</option>
          {LOSS_REASONS.map(r => <option key={r} value={r}>{r}</option>)}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Comments</label>
        <textarea value={comment} onChange={e => setComment(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none" rows={3} placeholder="Additional details about why this lead was lost" />
      </div>
      <div className="flex justify-end gap-3 pt-2">
        <button onClick={onClose} className="px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50">Cancel</button>
        <button onClick={handleSubmit} className="px-6 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700">Mark as Lost</button>
      </div>
    </div>
  );
};


// ==================== INQUIRY MODULE ====================
const InquiryModule = ({ inquiries, setInquiries, leads, users, currentUser, followups, setFollowups, addToast }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStage, setFilterStage] = useState('');
  const [showDetail, setShowDetail] = useState(null);
  const [showFollowup, setShowFollowup] = useState(null);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  const filtered = useMemo(() => {
    return inquiries.filter(i => {
      if (searchTerm && !(i.project?.toLowerCase().includes(searchTerm.toLowerCase()) || i.company?.toLowerCase().includes(searchTerm.toLowerCase()))) return false;
      if (filterStage && i.stage !== filterStage) return false;
      if (currentUser.role === 'SALES_EXEC' && i.assignedTo !== currentUser.id) return false;
      return true;
    }).sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [inquiries, searchTerm, filterStage, currentUser]);

  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} placeholder="Search inquiries..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none" />
          </div>
          <select value={filterStage} onChange={e => setFilterStage(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 outline-none">
            <option value="">All Stages</option>
            {INQUIRY_STAGES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      {filtered.length === 0 ? <EmptyState icon={FileSearch} title="No inquiries found" message="Inquiries are created when leads are converted." /> :
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {paginated.map(inq => {
            const exec = users.find(u => u.id === inq.assignedTo);
            return (
              <div key={inq.id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow border border-gray-100 p-4 cursor-pointer" onClick={() => setShowDetail(inq)}>
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-gray-900 text-sm">{inq.project}</h3>
                  <Badge color={inq.priority === 'High' ? 'red' : inq.priority === 'Medium' ? 'yellow' : 'green'}>{inq.priority}</Badge>
                </div>
                <p className="text-xs text-gray-500 mb-1">{inq.company}</p>
                <p className="text-xs text-gray-500 flex items-center gap-1 mb-3"><MapPin size={11} />{inq.city}, {inq.state}</p>
                <div className="flex items-center gap-2 mb-3">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${getStageColor(inq.stage)}`}>{inq.stage}</span>
                </div>
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-gray-500">{inq.area?.toLocaleString('en-IN')} Sq.ft</span>
                  <span className="font-bold text-[#E67817]">{formatCurrency(inq.estimatedValue)}</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                  <span className="flex items-center gap-1 text-xs text-gray-500">
                    <div className="w-5 h-5 bg-orange-100 rounded-full flex items-center justify-center text-orange-700 text-xs font-bold">{exec?.avatar}</div>
                    {exec?.name?.split(' ')[0]}
                  </span>
                  <button onClick={e => { e.stopPropagation(); setShowFollowup(inq); }} className="text-xs text-[#E67817] hover:underline flex items-center gap-1"><PhoneCall size={12} /> Followup</button>
                </div>
              </div>
            );
          })}
        </div>
      }
      <Pagination total={filtered.length} page={page} perPage={perPage} onPageChange={setPage} onPerPageChange={p => { setPerPage(p); setPage(1); }} />

      {/* Inquiry Detail */}
      {showDetail && (
        <Modal isOpen={true} onClose={() => setShowDetail(null)} title={showDetail.project} size="xl">
          <InquiryDetail inquiry={showDetail} users={users} followups={followups} setInquiries={setInquiries} addToast={addToast} />
        </Modal>
      )}

      {showFollowup && (
        <Modal isOpen={true} onClose={() => setShowFollowup(null)} title={`Log Followup — ${showFollowup.project}`} size="lg">
          <FollowupForm record={showFollowup} onClose={() => setShowFollowup(null)} followups={followups} setFollowups={setFollowups} currentUser={currentUser} addToast={addToast} />
        </Modal>
      )}
    </div>
  );
};

const InquiryDetail = ({ inquiry, users, followups, setInquiries, addToast }) => {
  const [tab, setTab] = useState('info');
  const exec = users.find(u => u.id === inquiry.assignedTo);
  const inqFollowups = followups.filter(f => f.inquiryId === inquiry.id).sort((a, b) => new Date(b.date) - new Date(a.date));

  const updateChecklist = (field, value) => {
    setInquiries(prev => prev.map(i => i.id === inquiry.id ? { ...i, checklist: { ...i.checklist, [field]: value } } : i));
  };

  return (
    <div>
      <div className="flex gap-2 mb-4 border-b border-gray-200 overflow-x-auto">
        {['info', 'checklist', 'products', 'competition', 'followups'].map(t => (
          <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 text-sm font-medium border-b-2 whitespace-nowrap ${tab === t ? 'border-[#E67817] text-[#E67817]' : 'border-transparent text-gray-500'}`}>
            {t === 'info' ? 'Inquiry Info' : t === 'checklist' ? 'Requirements' : t === 'products' ? 'Products' : t === 'competition' ? 'Competition' : 'Followups'}
          </button>
        ))}
      </div>

      {tab === 'info' && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div><p className="text-xs text-gray-500">Inquiry No</p><p className="text-sm font-medium font-mono">{inquiry.inquiryNo}</p></div>
          <div><p className="text-xs text-gray-500">Date</p><p className="text-sm">{formatDate(inquiry.date)}</p></div>
          <div><p className="text-xs text-gray-500">Stage</p><span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${getStageColor(inquiry.stage)}`}>{inquiry.stage}</span></div>
          <div><p className="text-xs text-gray-500">Company</p><p className="text-sm font-medium">{inquiry.company}</p></div>
          <div><p className="text-xs text-gray-500">Category</p><p className="text-sm">{inquiry.category}</p></div>
          <div><p className="text-xs text-gray-500">Location</p><p className="text-sm">{inquiry.city}, {inquiry.state}</p></div>
          <div><p className="text-xs text-gray-500">Area</p><p className="text-sm">{inquiry.area?.toLocaleString('en-IN')} Sq.ft</p></div>
          <div><p className="text-xs text-gray-500">Estimated Value</p><p className="text-sm font-bold text-[#E67817]">{formatCurrency(inquiry.estimatedValue)}</p></div>
          <div><p className="text-xs text-gray-500">Assigned To</p><p className="text-sm">{exec?.name}</p></div>
          <div><p className="text-xs text-gray-500">Urgency</p><Badge color={inquiry.urgency === 'Immediate' ? 'red' : inquiry.urgency === 'Short Term' ? 'orange' : 'blue'}>{inquiry.urgency}</Badge></div>
          <div><p className="text-xs text-gray-500">Expected Start</p><p className="text-sm">{formatDate(inquiry.expectedStartDate)}</p></div>
          <div><p className="text-xs text-gray-500">Expected Completion</p><p className="text-sm">{formatDate(inquiry.expectedCompletionDate)}</p></div>
          <div className="col-span-full"><p className="text-xs text-gray-500 mb-1">Products</p><div className="flex flex-wrap gap-1">{inquiry.products?.map((p, i) => <Badge key={i} color="orange">{p}</Badge>)}</div></div>
        </div>
      )}

      {tab === 'checklist' && (
        <div className="space-y-3">
          {[
            { key: 'brochureShared', label: 'Brochure Shared with Client', dateKey: 'brochureDate' },
            { key: 'techSpecShared', label: 'Technical Specification Shared', dateKey: 'techSpecDate' },
            { key: 'sampleDispatched', label: 'Sample Dispatched', dateKey: 'sampleDate' },
            { key: 'colourCardShared', label: 'Colour Shade Card Shared', dateKey: 'colourCardDate' },
            { key: 'drawingShared', label: 'Drawing/Layout Shared by Client', dateKey: 'drawingDate' },
            { key: 'siteVisitDone', label: 'Site Visit Conducted', dateKey: 'siteVisitDate' },
            { key: 'competitorComparison', label: 'Competitor Comparison Happening' },
          ].map(item => (
            <div key={item.key} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50">
              <input type="checkbox" checked={inquiry.checklist?.[item.key] || false} onChange={e => updateChecklist(item.key, e.target.checked)} className="w-4 h-4 rounded border-gray-300 text-orange-600 focus:ring-orange-500" />
              <div className="flex-1">
                <span className="text-sm text-gray-700">{item.label}</span>
                {inquiry.checklist?.[item.key] && inquiry.checklist?.[item.dateKey] && <span className="text-xs text-gray-400 ml-2">({formatDate(inquiry.checklist[item.dateKey])})</span>}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'products' && (
        <div>
          {inquiry.productLines?.length === 0 ? <EmptyState icon={Package} title="No product lines added" message="Product lines will be added during quotation." /> :
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  {['Profile', 'Colour', 'Finish', 'Metal', 'Area (Sft)', 'Rate', 'Amount'].map(h => <th key={h} className="px-3 py-2 text-left text-xs font-semibold text-gray-500">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {inquiry.productLines?.map((pl, i) => (
                  <tr key={i} className="border-b border-gray-50">
                    <td className="px-3 py-2 text-sm font-medium text-gray-900">{pl.profile}</td>
                    <td className="px-3 py-2 text-sm text-gray-600">{pl.colour}</td>
                    <td className="px-3 py-2 text-sm text-gray-600">{pl.finish}</td>
                    <td className="px-3 py-2 text-sm text-gray-600">{pl.metal}</td>
                    <td className="px-3 py-2 text-sm text-gray-600">{pl.area?.toLocaleString('en-IN')}</td>
                    <td className="px-3 py-2 text-sm text-gray-600">{formatCurrency(pl.rate)}</td>
                    <td className="px-3 py-2 text-sm font-semibold text-gray-900">{formatCurrency(pl.amount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>}
        </div>
      )}

      {tab === 'competition' && (
        <div className="space-y-4">
          <div>
            <p className="text-xs text-gray-500 mb-2">Competitors Quoted</p>
            <div className="flex flex-wrap gap-2">{inquiry.competitors?.map((c, i) => <Badge key={i} color="red">{c}</Badge>) || <span className="text-sm text-gray-400">None identified</span>}</div>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Schepper's Advantage</p>
            <p className="text-sm text-gray-700">{inquiry.advantage || 'Not specified'}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Decision Criterion</p>
            <Badge color="blue">{inquiry.decisionCriterion || 'Not specified'}</Badge>
          </div>
        </div>
      )}

      {tab === 'followups' && (
        <div className="space-y-3">
          {inqFollowups.length === 0 ? <EmptyState icon={PhoneCall} title="No followups yet" message="No followups logged for this inquiry." /> :
            inqFollowups.map(f => (
              <div key={f.id} className="border border-gray-200 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <Badge color="blue">{f.method}</Badge>
                  <span className="text-xs text-gray-500">{formatDate(f.date)}</span>
                  {f.sentiment && <Badge color={f.sentiment === 'Positive' ? 'green' : f.sentiment === 'Negative' ? 'red' : 'yellow'}>{f.sentiment}</Badge>}
                </div>
                <p className="text-sm text-gray-700">{f.notes}</p>
                {f.outcome && <p className="text-xs text-gray-500 mt-1">Outcome: {f.outcome}</p>}
              </div>
            ))
          }
        </div>
      )}
    </div>
  );
};


// ==================== QUOTATION MODULE ====================
const QuotationModule = ({ quotations, setQuotations, inquiries, users, currentUser, products, addToast, notifications, setNotifications }) => {
  const [showCreate, setShowCreate] = useState(false);
  const [showDetail, setShowDetail] = useState(null);
  const [showPreview, setShowPreview] = useState(null);
  const [filterStatus, setFilterStatus] = useState('');
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  const filtered = quotations.filter(q => {
    if (filterStatus && q.status !== filterStatus) return false;
    if (currentUser.role === 'SALES_EXEC' && q.preparedBy !== currentUser.id) return false;
    return true;
  }).sort((a, b) => new Date(b.date) - new Date(a.date));

  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const handleApprove = (quotation) => {
    setQuotations(prev => prev.map(q => q.id === quotation.id ? { ...q, status: 'Approved', approvedBy: currentUser.id, managerComment: 'Approved' } : q));
    setNotifications(prev => [...prev, { id: generateId('NOT'), type: 'quotation_approved', title: 'Quotation Approved', message: `Your quotation ${quotation.quotationNo} has been approved by ${currentUser.name}`, userId: quotation.preparedBy, linkType: 'quotation', linkId: quotation.id, read: false, createdAt: new Date().toISOString() }]);
    addToast('Quotation approved!', 'success');
  };

  const handleReject = (quotation, comment) => {
    setQuotations(prev => prev.map(q => q.id === quotation.id ? { ...q, status: 'Changes Requested', managerComment: comment || 'Please review and revise' } : q));
    addToast('Changes requested on quotation', 'warning');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 outline-none">
            <option value="">All Status</option>
            {QUOTATION_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <button onClick={() => setShowCreate(true)} className="px-4 py-2 bg-[#E67817] text-white rounded-lg text-sm font-medium hover:bg-[#C45F0A] flex items-center gap-1"><Plus size={16} /> New Quotation</button>
      </div>

      {/* Approval Queue for Managers */}
      {['MANAGER', 'SUPER_ADMIN', 'ADMIN'].includes(currentUser.role) && quotations.some(q => q.status === 'Pending Approval') && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
          <h3 className="text-sm font-semibold text-yellow-800 mb-3 flex items-center gap-2"><AlertCircle size={16} /> Approval Queue</h3>
          <div className="space-y-2">
            {quotations.filter(q => q.status === 'Pending Approval').map(q => (
              <div key={q.id} className="flex items-center justify-between bg-white rounded-lg p-3 border border-yellow-100">
                <div>
                  <p className="text-sm font-medium text-gray-900">{q.quotationNo} — {q.client}</p>
                  <p className="text-xs text-gray-500">{formatCurrency(q.grandTotal)} | By: {users.find(u => u.id === q.preparedBy)?.name}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => setShowPreview(q)} className="px-3 py-1 text-xs border border-gray-300 rounded-lg hover:bg-gray-50"><Eye size={12} className="inline mr-1" />View</button>
                  <button onClick={() => handleApprove(q)} className="px-3 py-1 text-xs bg-green-600 text-white rounded-lg hover:bg-green-700"><Check size={12} className="inline mr-1" />Approve</button>
                  <button onClick={() => handleReject(q)} className="px-3 py-1 text-xs bg-red-600 text-white rounded-lg hover:bg-red-700"><X size={12} className="inline mr-1" />Reject</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {filtered.length === 0 ? <EmptyState icon={FileText} title="No quotations found" message="Create a new quotation to get started." action="+ New Quotation" onAction={() => setShowCreate(true)} /> :
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  {['Quotation No', 'Client', 'Date', 'Grand Total', 'Status', 'Prepared By', 'Actions'].map(h => <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {paginated.map(q => (
                  <tr key={q.id} className="border-b border-gray-50 hover:bg-orange-50/30">
                    <td className="px-4 py-3 text-sm font-mono text-gray-900">{q.quotationNo}</td>
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{q.client}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{formatDate(q.date)}</td>
                    <td className="px-4 py-3 text-sm font-bold text-[#E67817]">{formatCurrency(q.grandTotal)}</td>
                    <td className="px-4 py-3"><span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${getStageColor(q.status)}`}>{q.status}</span></td>
                    <td className="px-4 py-3 text-sm text-gray-600">{users.find(u => u.id === q.preparedBy)?.name}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button onClick={() => setShowPreview(q)} className="p-1 hover:bg-gray-100 rounded text-gray-500" title="Preview"><Eye size={14} /></button>
                        {q.status === 'Approved' && <button onClick={() => addToast('Quotation shared with client via WhatsApp', 'success')} className="p-1 hover:bg-green-50 rounded text-green-600" title="Share"><Share2 size={14} /></button>}
                        {q.status === 'Approved' && <button onClick={() => addToast('Download PDF simulated', 'info')} className="p-1 hover:bg-blue-50 rounded text-blue-600" title="Download"><Download size={14} /></button>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination total={filtered.length} page={page} perPage={perPage} onPageChange={setPage} onPerPageChange={p => { setPerPage(p); setPage(1); }} />
        </div>
      }

      {showCreate && <QuotationCreateWizard onClose={() => setShowCreate(false)} quotations={quotations} setQuotations={setQuotations} inquiries={inquiries} users={users} currentUser={currentUser} products={products} addToast={addToast} notifications={notifications} setNotifications={setNotifications} />}
      {showPreview && <QuotationPreview quotation={showPreview} onClose={() => setShowPreview(null)} users={users} addToast={addToast} />}
    </div>
  );
};


// ==================== QUOTATION CREATE WIZARD ====================
const QuotationCreateWizard = ({ onClose, quotations, setQuotations, inquiries, users, currentUser, products, addToast, notifications, setNotifications }) => {
  const [step, setStep] = useState(1);
  const [selectedInquiry, setSelectedInquiry] = useState('');
  const [form, setForm] = useState({
    quotationNo: generateQuotationNo(quotations.length), date: new Date().toISOString().split('T')[0],
    validUntil: new Date(Date.now() + 15 * 86400000).toISOString().split('T')[0],
    client: '', clientAddress: '', siteLocation: '', attn: '', ref: '', entity: 'SEPL',
    lineItems: [{ sn: 1, profile: '', specs: '', colour: '', finish: 'Plain PC', gap: '', metal: 'GS', area: '', rate: '', amount: 0, notes: '' }],
    discountPercent: 0, paymentTerms: [{ percent: 50, milestone: 'Against Work Order', remark: '' }, { percent: 40, milestone: 'Against Delivery', remark: 'Part/Tower wise against tax invoice' }, { percent: 10, milestone: 'After Completion', remark: 'Phase/Tower wise' }],
    scopeOfWork: [{ sn: 1, scope: 'Supply of Metal Ceiling Material', inScopeOf: 'Schepper', remark: 'As per approved specifications' }, { sn: 2, scope: 'Installation and Supervision', inScopeOf: 'Schepper', remark: 'Skilled labour provided' }, { sn: 3, scope: 'Civil/Structural Work', inScopeOf: 'Client', remark: 'All civil work' }],
    terms: { quantities: true, gst: true, validity: true, transport: true, delivery: true, paymentText: '50% against Work Order, 40% against Delivery, 10% after Completion', noCash: true },
  });

  useEffect(() => {
    if (selectedInquiry) {
      const inq = inquiries.find(i => i.id === selectedInquiry);
      if (inq) {
        setForm(prev => ({
          ...prev, client: inq.company, clientAddress: `${inq.address}, ${inq.city}, ${inq.state} - ${inq.pin}`,
          siteLocation: `${inq.project}, ${inq.city}`, attn: inq.contacts?.[0]?.name || '',
          ref: `Quotation for ${inq.products?.[0] || 'Metal Ceiling'} System to be Supplied and Installed`,
          lineItems: inq.productLines?.length > 0 ? inq.productLines.map((pl, i) => ({
            sn: i + 1, profile: pl.profile, specs: pl.specs, colour: pl.colour, finish: pl.finish || 'Plain PC',
            gap: pl.gap || '', metal: pl.metal || 'GS', area: pl.area || '', rate: pl.rate || '', amount: pl.amount || 0, notes: ''
          })) : prev.lineItems
        }));
      }
    }
  }, [selectedInquiry, inquiries]);

  const updateLineItem = (idx, field, value) => {
    setForm(prev => {
      const items = [...prev.lineItems];
      items[idx] = { ...items[idx], [field]: value };
      if (field === 'area' || field === 'rate') {
        items[idx].amount = (Number(items[idx].area) || 0) * (Number(items[idx].rate) || 0);
      }
      if (field === 'profile') {
        const product = products.find(p => p.name === value);
        if (product) {
          items[idx].specs = `${product.metal === 'GS' ? 'Galvanised Steel' : 'Aluminium'} Panel with powder coating`;
          items[idx].metal = product.metal;
          const gapKey = items[idx].gap;
          if (product.gaps[gapKey]) {
            items[idx].rate = items[idx].finish === 'Wooden' ? product.gaps[gapKey].wooden : product.gaps[gapKey].plain;
          } else if (product.plainRate) {
            items[idx].rate = items[idx].finish === 'Wooden' ? product.woodenRate : product.plainRate;
          }
          items[idx].amount = (Number(items[idx].area) || 0) * (Number(items[idx].rate) || 0);
        }
      }
      return { ...prev, lineItems: items };
    });
  };

  const addLineItem = () => {
    setForm(prev => ({ ...prev, lineItems: [...prev.lineItems, { sn: prev.lineItems.length + 1, profile: '', specs: '', colour: '', finish: 'Plain PC', gap: '', metal: 'GS', area: '', rate: '', amount: 0, notes: '' }] }));
  };

  const removeLineItem = (idx) => {
    if (form.lineItems.length > 1) {
      setForm(prev => ({ ...prev, lineItems: prev.lineItems.filter((_, i) => i !== idx).map((item, i) => ({ ...item, sn: i + 1 })) }));
    }
  };

  const subTotal = form.lineItems.reduce((s, i) => s + (Number(i.amount) || 0), 0);
  const discountAmount = subTotal * (Number(form.discountPercent) || 0) / 100;
  const afterDiscount = subTotal - discountAmount;
  const gstAmount = afterDiscount * 0.18;
  const grandTotal = afterDiscount + gstAmount;

  const handleSubmit = () => {
    if (!form.client) { addToast('Please fill in client details', 'error'); return; }
    if (form.lineItems.every(i => !i.amount)) { addToast('Please add at least one line item', 'error'); return; }
    const newQuotation = {
      id: generateId('QUO'), ...form, inquiryId: selectedInquiry || null,
      preparedBy: currentUser.id, approvedBy: '', status: 'Pending Approval',
      subTotal, discountAmount, afterDiscount, gstRate: 18, gstAmount, grandTotal, managerComment: ''
    };
    setQuotations(prev => [...prev, newQuotation]);
    // Notify manager
    const manager = users.find(u => u.role === 'MANAGER');
    if (manager) {
      setNotifications(prev => [...prev, { id: generateId('NOT'), type: 'quotation_approve', title: 'Quotation pending approval', message: `Quotation ${form.quotationNo} from ${currentUser.name} pending your approval. Amount: ${formatCurrency(grandTotal)}`, userId: manager.id, linkType: 'quotation', linkId: newQuotation.id, read: false, createdAt: new Date().toISOString() }]);
    }
    addToast(`Quotation ${form.quotationNo} submitted for approval!`, 'success');
    onClose();
  };

  return (
    <Modal isOpen={true} onClose={onClose} title="Create Quotation" size="xl">
      {/* Step indicators */}
      <div className="flex items-center gap-2 mb-6">
        {['Header', 'Line Items', 'Terms', 'Preview'].map((s, i) => (
          <button key={i} onClick={() => setStep(i + 1)} className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium ${step === i + 1 ? 'bg-[#E67817] text-white' : step > i + 1 ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}>
            {step > i + 1 ? <Check size={12} /> : null} {s}
          </button>
        ))}
      </div>

      {step === 1 && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Pre-fill from Inquiry</label>
            <select value={selectedInquiry} onChange={e => setSelectedInquiry(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none">
              <option value="">Select Inquiry (optional)</option>
              {inquiries.map(i => <option key={i.id} value={i.id}>{i.inquiryNo} — {i.project} ({i.company})</option>)}
            </select>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Quotation No</label>
              <input type="text" value={form.quotationNo} onChange={e => setForm(p => ({...p, quotationNo: e.target.value}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Date</label>
              <input type="date" value={form.date} onChange={e => setForm(p => ({...p, date: e.target.value}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Valid Until</label>
              <input type="date" value={form.validUntil} onChange={e => setForm(p => ({...p, validUntil: e.target.value}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Entity</label>
              <select value={form.entity} onChange={e => setForm(p => ({...p, entity: e.target.value}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none">
                <option value="SEPL">SEPL (Schepper Enterprise Pvt Ltd)</option>
                <option value="SMCPL">SMCPL (Schepper Metal Ceilings Pvt Ltd)</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-gray-600 mb-1">Client</label>
              <input type="text" value={form.client} onChange={e => setForm(p => ({...p, client: e.target.value}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none" placeholder="Company name" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-gray-600 mb-1">Client Address</label>
              <textarea value={form.clientAddress} onChange={e => setForm(p => ({...p, clientAddress: e.target.value}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none" rows={2} />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Attention</label>
              <input type="text" value={form.attn} onChange={e => setForm(p => ({...p, attn: e.target.value}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Site Location</label>
              <input type="text" value={form.siteLocation} onChange={e => setForm(p => ({...p, siteLocation: e.target.value}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-gray-600 mb-1">Reference</label>
              <input type="text" value={form.ref} onChange={e => setForm(p => ({...p, ref: e.target.value}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none" />
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  {['SN', 'Profile', 'Colour', 'Finish', 'Gap', 'Area (Sft)', 'Rate (₹)', 'Amount (₹)', ''].map(h => <th key={h} className="px-2 py-2 text-left text-xs font-semibold text-gray-500">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {form.lineItems.map((item, idx) => (
                  <tr key={idx} className="border-b border-gray-100">
                    <td className="px-2 py-2 text-xs text-gray-500">{item.sn}</td>
                    <td className="px-2 py-2">
                      <select value={item.profile} onChange={e => updateLineItem(idx, 'profile', e.target.value)} className="w-full px-2 py-1 border rounded text-xs outline-none min-w-[180px]">
                        <option value="">Select Product</option>
                        {products.filter(p => p.active).map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
                        <option value="Installation - Labour & Supervision">Installation - Labour & Supervision</option>
                      </select>
                    </td>
                    <td className="px-2 py-2"><input type="text" value={item.colour} onChange={e => updateLineItem(idx, 'colour', e.target.value)} className="w-full px-2 py-1 border rounded text-xs outline-none min-w-[100px]" placeholder="RAL 9010" /></td>
                    <td className="px-2 py-2">
                      <select value={item.finish} onChange={e => updateLineItem(idx, 'finish', e.target.value)} className="px-2 py-1 border rounded text-xs outline-none">
                        <option value="Plain PC">Plain PC</option><option value="Wooden">Wooden</option><option value="Coil Coated">Coil Coated</option>
                      </select>
                    </td>
                    <td className="px-2 py-2">
                      <select value={item.gap} onChange={e => updateLineItem(idx, 'gap', e.target.value)} className="px-2 py-1 border rounded text-xs outline-none">
                        <option value="">-</option>
                        {['25', '50', '75', '100', '125', '150', '175', '200'].map(g => <option key={g} value={g}>{g}mm</option>)}
                      </select>
                    </td>
                    <td className="px-2 py-2"><input type="number" value={item.area} onChange={e => updateLineItem(idx, 'area', e.target.value)} className="w-20 px-2 py-1 border rounded text-xs outline-none" /></td>
                    <td className="px-2 py-2"><input type="number" value={item.rate} onChange={e => updateLineItem(idx, 'rate', e.target.value)} className="w-20 px-2 py-1 border rounded text-xs outline-none" /></td>
                    <td className="px-2 py-2 font-semibold text-xs">{formatCurrency(item.amount)}</td>
                    <td className="px-2 py-2"><button onClick={() => removeLineItem(idx)} className="text-red-400 hover:text-red-600"><Trash2 size={14} /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex gap-2">
            <button onClick={addLineItem} className="px-3 py-1.5 border-2 border-dashed border-gray-300 rounded-lg text-xs text-gray-500 hover:border-orange-300"><Plus size={12} className="inline" /> Add Item</button>
            <button onClick={() => setForm(prev => ({ ...prev, lineItems: [...prev.lineItems, { sn: prev.lineItems.length + 1, profile: 'Installation - Labour & Supervision', specs: 'Complete installation including labour, supervision, scaffolding', colour: '-', finish: '-', gap: '', metal: '-', area: '', rate: '', amount: 0, notes: '' }] }))} className="px-3 py-1.5 border-2 border-dashed border-orange-300 rounded-lg text-xs text-orange-600 hover:bg-orange-50"><Plus size={12} className="inline" /> Add Installation</button>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-gray-600">Sub Total:</span><span className="font-medium">{formatCurrency(subTotal)}</span></div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2"><span className="text-gray-600">Discount:</span><input type="number" value={form.discountPercent} onChange={e => setForm(p => ({...p, discountPercent: e.target.value}))} className="w-16 px-2 py-1 border rounded text-xs" />%</div>
              <span className="text-red-600">-{formatCurrency(discountAmount)}</span>
            </div>
            <div className="flex justify-between"><span className="text-gray-600">After Discount:</span><span className="font-medium">{formatCurrency(afterDiscount)}</span></div>
            <div className="flex justify-between"><span className="text-gray-600">GST @ 18%:</span><span>{formatCurrency(gstAmount)}</span></div>
            <div className="flex justify-between text-lg font-bold border-t pt-2"><span className="text-gray-900">Grand Total:</span><span className="text-[#E67817]">{formatCurrency(grandTotal)}</span></div>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-6">
          <div>
            <h4 className="text-sm font-semibold text-gray-700 mb-3">General Terms</h4>
            <div className="space-y-2">
              {[
                { key: 'quantities', label: 'Quantities are approximate; final by Joint Measurement' },
                { key: 'gst', label: 'GST @ 18% applicable above quoted rates' },
                { key: 'validity', label: 'Rates valid for 15 days from quotation date' },
                { key: 'transport', label: 'Transportation, loading, unloading, and wastage included' },
                { key: 'delivery', label: 'Delivery: 15-20 days from confirmed work order' },
                { key: 'noCash', label: 'Cash transactions not accepted by Schepper' },
              ].map(t => (
                <label key={t.key} className="flex items-center gap-2 text-sm text-gray-700">
                  <input type="checkbox" checked={form.terms[t.key]} onChange={e => setForm(p => ({...p, terms: {...p.terms, [t.key]: e.target.checked}}))} className="rounded border-gray-300 text-orange-600 focus:ring-orange-500" />
                  {t.label}
                </label>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-700 mb-3">Payment Terms</h4>
            <table className="w-full text-sm">
              <thead className="bg-gray-50"><tr><th className="px-3 py-2 text-left text-xs">%</th><th className="px-3 py-2 text-left text-xs">Milestone</th><th className="px-3 py-2 text-left text-xs">Remark</th><th className="px-3 py-2 text-xs"></th></tr></thead>
              <tbody>
                {form.paymentTerms.map((pt, i) => (
                  <tr key={i} className="border-b">
                    <td className="px-3 py-2"><input type="number" value={pt.percent} onChange={e => { const pts = [...form.paymentTerms]; pts[i].percent = e.target.value; setForm(p => ({...p, paymentTerms: pts})); }} className="w-16 px-2 py-1 border rounded text-xs" /></td>
                    <td className="px-3 py-2"><input type="text" value={pt.milestone} onChange={e => { const pts = [...form.paymentTerms]; pts[i].milestone = e.target.value; setForm(p => ({...p, paymentTerms: pts})); }} className="w-full px-2 py-1 border rounded text-xs" /></td>
                    <td className="px-3 py-2"><input type="text" value={pt.remark} onChange={e => { const pts = [...form.paymentTerms]; pts[i].remark = e.target.value; setForm(p => ({...p, paymentTerms: pts})); }} className="w-full px-2 py-1 border rounded text-xs" /></td>
                    <td className="px-3 py-2"><button onClick={() => setForm(p => ({...p, paymentTerms: p.paymentTerms.filter((_, j) => j !== i)}))} className="text-red-400"><Trash2 size={12} /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button onClick={() => setForm(p => ({...p, paymentTerms: [...p.paymentTerms, { percent: 0, milestone: '', remark: '' }]}))} className="mt-2 text-xs text-[#E67817] hover:underline"><Plus size={12} className="inline" /> Add Row</button>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-700 mb-3">Scope of Work</h4>
            <table className="w-full text-sm">
              <thead className="bg-gray-50"><tr><th className="px-3 py-2 text-left text-xs">SN</th><th className="px-3 py-2 text-left text-xs">Scope</th><th className="px-3 py-2 text-left text-xs">In Scope Of</th><th className="px-3 py-2 text-left text-xs">Remark</th></tr></thead>
              <tbody>
                {form.scopeOfWork.map((sw, i) => (
                  <tr key={i} className="border-b">
                    <td className="px-3 py-2 text-xs">{sw.sn}</td>
                    <td className="px-3 py-2"><input type="text" value={sw.scope} onChange={e => { const sow = [...form.scopeOfWork]; sow[i].scope = e.target.value; setForm(p => ({...p, scopeOfWork: sow})); }} className="w-full px-2 py-1 border rounded text-xs" /></td>
                    <td className="px-3 py-2">
                      <select value={sw.inScopeOf} onChange={e => { const sow = [...form.scopeOfWork]; sow[i].inScopeOf = e.target.value; setForm(p => ({...p, scopeOfWork: sow})); }} className="px-2 py-1 border rounded text-xs">
                        <option value="Schepper">Schepper</option><option value="Client">Client</option><option value="Contractor">Contractor</option>
                      </select>
                    </td>
                    <td className="px-3 py-2"><input type="text" value={sw.remark} onChange={e => { const sow = [...form.scopeOfWork]; sow[i].remark = e.target.value; setForm(p => ({...p, scopeOfWork: sow})); }} className="w-full px-2 py-1 border rounded text-xs" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="space-y-4">
          <QuotationPreviewContent quotation={{ ...form, subTotal, discountAmount, afterDiscount, gstRate: 18, gstAmount, grandTotal }} users={users} currentUser={currentUser} />
        </div>
      )}

      <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200">
        <button onClick={() => step > 1 ? setStep(s => s - 1) : onClose()} className="px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50"><ArrowLeft size={14} className="inline mr-1" />{step > 1 ? 'Previous' : 'Cancel'}</button>
        {step < 4 ? <button onClick={() => setStep(s => s + 1)} className="px-6 py-2 bg-[#E67817] text-white rounded-lg text-sm font-medium hover:bg-[#C45F0A]">Next <ArrowRight size={14} className="inline ml-1" /></button>
        : <button onClick={handleSubmit} className="px-6 py-2 bg-[#E67817] text-white rounded-lg text-sm font-medium hover:bg-[#C45F0A]"><Send size={14} className="inline mr-1" /> Submit for Approval</button>}
      </div>
    </Modal>
  );
};

// ==================== QUOTATION PREVIEW ====================
const QuotationPreviewContent = ({ quotation, users, currentUser }) => (
  <div className="bg-white border border-gray-200 rounded-lg p-6 text-sm">
    {/* Header */}
    <div className="flex items-start justify-between border-b-2 border-[#E67817] pb-4 mb-4">
      <div className="flex items-center gap-3">
        <div className="w-14 h-14 bg-gradient-to-br from-[#E67817] to-[#C45F0A] rounded-full flex items-center justify-center text-white text-2xl font-bold">S</div>
        <div>
          <h1 className="text-xl font-bold text-gray-900 tracking-wide">SCHEPPER</h1>
          <p className="text-xs text-gray-500">Metal False Ceiling & Exterior Elevation Systems</p>
          <p className="text-xs text-gray-400">408, 4th Floor, Sivanta One Business Park, Ahmedabad - 380013</p>
        </div>
      </div>
      <div className="text-right text-xs text-gray-500">
        <p>ISO 9001:2015 | ISO 14001:2015</p>
        <p>ISO 45001:2018 | IGBC Member</p>
      </div>
    </div>
    <h2 className="text-center text-lg font-bold text-[#E67817] mb-4">COMMERCIAL QUOTATION</h2>
    <div className="grid grid-cols-2 gap-4 mb-4 text-xs">
      <div><span className="text-gray-500">Quotation No:</span> <span className="font-medium">{quotation.quotationNo}</span></div>
      <div><span className="text-gray-500">Date:</span> <span className="font-medium">{formatDate(quotation.date)}</span></div>
      <div><span className="text-gray-500">Valid Until:</span> <span className="font-medium">{formatDate(quotation.validUntil)}</span></div>
      <div><span className="text-gray-500">Entity:</span> <span className="font-medium">{quotation.entity}</span></div>
      <div className="col-span-2"><span className="text-gray-500">To:</span> <span className="font-medium">{quotation.client}</span></div>
      <div className="col-span-2"><span className="text-gray-500">Ref:</span> <span className="font-medium">{quotation.ref}</span></div>
    </div>
    {/* Line Items */}
    <table className="w-full text-xs mb-4 border">
      <thead className="bg-[#E67817] text-white">
        <tr>{['SN', 'Profile', 'Colour/Finish', 'Area (Sft)', 'Rate (₹/Sft)', 'Amount (₹)'].map(h => <th key={h} className="px-2 py-2 text-left">{h}</th>)}</tr>
      </thead>
      <tbody>
        {quotation.lineItems?.map((item, i) => (
          <tr key={i} className="border-b"><td className="px-2 py-1.5">{item.sn}</td><td className="px-2 py-1.5">{item.profile}</td><td className="px-2 py-1.5">{item.colour} / {item.finish}</td><td className="px-2 py-1.5">{Number(item.area)?.toLocaleString('en-IN')}</td><td className="px-2 py-1.5">{formatCurrency(item.rate)}</td><td className="px-2 py-1.5 font-medium">{formatCurrency(item.amount)}</td></tr>
        ))}
      </tbody>
    </table>
    <div className="flex justify-end">
      <div className="w-64 space-y-1 text-xs">
        <div className="flex justify-between"><span>Sub Total:</span><span className="font-medium">{formatCurrency(quotation.subTotal)}</span></div>
        {quotation.discountPercent > 0 && <div className="flex justify-between text-red-600"><span>Discount ({quotation.discountPercent}%):</span><span>-{formatCurrency(quotation.discountAmount)}</span></div>}
        <div className="flex justify-between"><span>After Discount:</span><span>{formatCurrency(quotation.afterDiscount)}</span></div>
        <div className="flex justify-between"><span>GST @ 18%:</span><span>{formatCurrency(quotation.gstAmount)}</span></div>
        <div className="flex justify-between font-bold text-sm border-t pt-1"><span>Grand Total:</span><span className="text-[#E67817]">{formatCurrency(quotation.grandTotal)}</span></div>
      </div>
    </div>
    {/* Payment Terms */}
    {quotation.paymentTerms?.length > 0 && (
      <div className="mt-4">
        <h4 className="text-xs font-bold text-gray-700 mb-2">Payment Terms:</h4>
        <table className="w-full text-xs border">
          <thead className="bg-gray-100"><tr><th className="px-2 py-1 text-left">%</th><th className="px-2 py-1 text-left">Milestone</th><th className="px-2 py-1 text-left">Remark</th></tr></thead>
          <tbody>{quotation.paymentTerms.map((pt, i) => <tr key={i} className="border-b"><td className="px-2 py-1">{pt.percent}%</td><td className="px-2 py-1">{pt.milestone}</td><td className="px-2 py-1">{pt.remark}</td></tr>)}</tbody>
        </table>
      </div>
    )}
    {/* Bank Details */}
    <div className="mt-4 p-3 bg-gray-50 rounded text-xs">
      <h4 className="font-bold text-gray-700 mb-1">Bank Details:</h4>
      <p>Bank: ICICI Bank | A/C: 231105000512 | IFSC: ICIC0002311</p>
      <p>GST IN: 24ABECS1405M1ZG | CIN: U74999GJ2020PTC115326</p>
    </div>
    {/* Footer */}
    <div className="mt-4 pt-3 border-t text-xs text-gray-500 text-center">
      <p>Schepper Enterprise Pvt Ltd | 408, Sivanta One, Usmanpura, Ahmedabad - 380013</p>
      <p>Tel: +91 9574590247 | Email: info@schepper.in | Web: www.schepper.in</p>
    </div>
  </div>
);

const QuotationPreview = ({ quotation, onClose, users, addToast }) => (
  <Modal isOpen={true} onClose={onClose} title={`Quotation Preview — ${quotation.quotationNo}`} size="xl">
    <QuotationPreviewContent quotation={quotation} users={users} />
    <div className="flex justify-end gap-3 mt-4 pt-4 border-t">
      {quotation.status === 'Approved' && <>
        <button onClick={() => addToast('Quotation shared with client via WhatsApp', 'success')} className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700 flex items-center gap-1"><Share2 size={14} /> Share to Client</button>
        <button onClick={() => addToast('PDF download simulated', 'info')} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 flex items-center gap-1"><Download size={14} /> Download PDF</button>
      </>}
      <button onClick={onClose} className="px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50">Close</button>
    </div>
  </Modal>
);


// ==================== DIRECTORY MODULE ====================
const DirectoryModule = ({ leads, inquiries, users, currentUser, addToast, auditLog, setAuditLog }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [revealedNumbers, setRevealedNumbers] = useState({});

  const contacts = useMemo(() => {
    const map = new Map();
    [...leads, ...inquiries].forEach(record => {
      record.contacts?.forEach(c => {
        if (c.name && c.mobile) {
          const key = c.mobile;
          if (!map.has(key)) {
            map.set(key, { ...c, company: record.company, project: record.project, source: record.id, whatsapp: c.whatsapp || c.mobile });
          }
        }
      });
    });
    return Array.from(map.values());
  }, [leads, inquiries]);

  const filtered = contacts.filter(c => {
    if (!searchTerm) return true;
    const s = searchTerm.toLowerCase();
    return c.name?.toLowerCase().includes(s) || c.company?.toLowerCase().includes(s) || c.mobile?.includes(s) || c.designation?.toLowerCase().includes(s);
  });

  const revealNumber = (mobile) => {
    setRevealedNumbers(prev => ({ ...prev, [mobile]: true }));
    setAuditLog(prev => [...prev, { id: generateId('AUD'), userId: currentUser.id, action: 'directory.reveal', record: mobile, details: `Revealed number ending ${mobile.slice(-4)}`, timestamp: new Date().toISOString(), location: 'Ahmedabad, Gujarat' }]);
  };

  const logCall = (contact) => {
    setAuditLog(prev => [...prev, { id: generateId('AUD'), userId: currentUser.id, action: 'directory.call', record: contact.mobile, details: `Called ${contact.name} (${contact.company})`, timestamp: new Date().toISOString(), location: 'Ahmedabad, Gujarat' }]);
    window.open(`tel:+91${contact.mobile}`, '_self');
    addToast(`Calling ${contact.name}...`, 'info');
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-lg">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} placeholder="Search contacts..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none" />
        </div>
        <span className="text-sm text-gray-500">{filtered.length} contacts</span>
      </div>

      {filtered.length === 0 ? <EmptyState icon={Phone} title="No contacts found" message="Contacts are auto-populated from leads and inquiries." /> :
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((c, i) => (
            <div key={i} className="bg-white rounded-xl shadow-md p-4 border border-gray-100">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm">{c.name}</h3>
                  <p className="text-xs text-gray-500">{c.company}</p>
                </div>
                {c.designation && <Badge color="blue">{c.designation}</Badge>}
              </div>
              <div className="space-y-2 mt-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">
                    {revealedNumbers[c.mobile] ? formatPhone(c.mobile) : `+91 ●●●●● ${c.mobile.slice(-4)}`}
                  </span>
                  {!revealedNumbers[c.mobile] && <button onClick={() => revealNumber(c.mobile)} className="text-xs text-[#E67817] hover:underline flex items-center gap-1"><Unlock size={12} /> Reveal</button>}
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <button onClick={() => logCall(c)} className="flex-1 py-1.5 bg-green-600 text-white text-xs rounded-lg hover:bg-green-700 flex items-center justify-center gap-1"><PhoneCall size={12} /> Call</button>
                  <a href={`https://wa.me/91${c.whatsapp || c.mobile}`} target="_blank" rel="noreferrer" className="flex-1 py-1.5 bg-green-500 text-white text-xs rounded-lg hover:bg-green-600 flex items-center justify-center gap-1"><MessageSquare size={12} /> WhatsApp</a>
                  {c.email && <a href={`mailto:${c.email}`} className="py-1.5 px-3 bg-blue-50 text-blue-600 text-xs rounded-lg hover:bg-blue-100"><Mail size={12} /></a>}
                </div>
              </div>
            </div>
          ))}
        </div>
      }
    </div>
  );
};

// ==================== NOTIFICATION CENTER ====================
const NotificationCenter = ({ notifications, setNotifications, currentUser }) => {
  const userNotifs = notifications.filter(n => n.userId === currentUser.id).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => n.userId === currentUser.id ? { ...n, read: true } : n));
  };

  const typeIcons = {
    followup_due: Bell, followup_overdue: AlertTriangle, lead_assigned: Clipboard,
    quotation_approve: FileCheck, quotation_approved: CheckCircle, changes_requested: Edit3,
    lead_lost: XCircle, kra_alert: Target, new_inquiry: FilePlus, missed_followup: PhoneCall
  };

  const typeColors = {
    followup_due: 'text-orange-600 bg-orange-50', followup_overdue: 'text-red-600 bg-red-50',
    lead_assigned: 'text-blue-600 bg-blue-50', quotation_approve: 'text-yellow-600 bg-yellow-50',
    quotation_approved: 'text-green-600 bg-green-50', changes_requested: 'text-orange-600 bg-orange-50',
    lead_lost: 'text-red-600 bg-red-50', kra_alert: 'text-purple-600 bg-purple-50',
    new_inquiry: 'text-blue-600 bg-blue-50', missed_followup: 'text-red-600 bg-red-50'
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-900">Notifications</h2>
        <button onClick={markAllRead} className="text-sm text-[#E67817] hover:underline">Mark All Read</button>
      </div>
      {userNotifs.length === 0 ? <EmptyState icon={Bell} title="No notifications" message="You're all caught up!" /> :
        <div className="space-y-2">
          {userNotifs.map(n => {
            const Icon = typeIcons[n.type] || Bell;
            const colorClass = typeColors[n.type] || 'text-gray-600 bg-gray-50';
            return (
              <div key={n.id} className={`flex items-start gap-3 p-4 rounded-xl border ${!n.read ? 'bg-orange-50/50 border-orange-100' : 'bg-white border-gray-100'} cursor-pointer hover:shadow-sm`}
                onClick={() => setNotifications(prev => prev.map(x => x.id === n.id ? { ...x, read: true } : x))}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${colorClass}`}>
                  <Icon size={14} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm ${!n.read ? 'font-semibold text-gray-900' : 'text-gray-700'}`}>{n.title}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{n.message}</p>
                  <p className="text-xs text-gray-400 mt-1">{timeAgo(n.createdAt)}</p>
                </div>
                {!n.read && <div className="w-2 h-2 bg-[#E67817] rounded-full flex-shrink-0 mt-2" />}
              </div>
            );
          })}
        </div>
      }
    </div>
  );
};

// ==================== REPORTS MODULE ====================
const ReportsModule = ({ leads, inquiries, quotations, followups, users }) => {
  const [tab, setTab] = useState('leads');

  const sourceStats = LEAD_SOURCES.map(s => {
    const sourceLeads = leads.filter(l => l.source === s);
    const converted = sourceLeads.filter(l => l.stage === 'Converted' || l.stage === 'Won');
    return { source: s, leads: sourceLeads.length, converted: converted.length, rate: sourceLeads.length ? Math.round(converted.length / sourceLeads.length * 100) : 0 };
  }).filter(s => s.leads > 0).sort((a, b) => b.leads - a.leads);

  const stageData = LEAD_STAGES.map(s => ({ stage: s, count: leads.filter(l => l.stage === s).length })).filter(d => d.count > 0);

  const teamPerf = users.filter(u => u.role === 'SALES_EXEC').map(u => ({
    name: u.name, leads: leads.filter(l => l.assignedTo === u.id).length,
    inquiries: inquiries.filter(i => i.assignedTo === u.id).length,
    quotations: quotations.filter(q => q.preparedBy === u.id).length,
    won: leads.filter(l => l.assignedTo === u.id && l.stage === 'Won').length,
    pipeline: inquiries.filter(i => i.assignedTo === u.id && !['Won', 'Lost'].includes(i.stage)).reduce((s, i) => s + (i.estimatedValue || 0), 0),
    followups: followups.filter(f => f.userId === u.id).length,
  })).sort((a, b) => b.pipeline - a.pipeline);

  return (
    <div className="space-y-4">
      <div className="flex gap-2 border-b border-gray-200 overflow-x-auto">
        {[
          { id: 'leads', label: 'Lead Report' }, { id: 'inquiries', label: 'Inquiry Report' },
          { id: 'quotations', label: 'Quotation Report' }, { id: 'team', label: 'Team Performance' },
          { id: 'kra', label: 'KRA Scorecard' }, { id: 'gps', label: 'GPS/Field Activity' },
        ].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} className={`px-4 py-2 text-sm font-medium border-b-2 whitespace-nowrap ${tab === t.id ? 'border-[#E67817] text-[#E67817]' : 'border-transparent text-gray-500'}`}>{t.label}</button>
        ))}
      </div>

      {tab === 'leads' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatsCard icon={Clipboard} label="Total Leads" value={leads.length} borderColor="border-l-blue-500" />
            <StatsCard icon={TrendingUp} label="Converted" value={leads.filter(l => l.stage === 'Converted').length} borderColor="border-l-green-500" />
            <StatsCard icon={XCircle} label="Lost" value={leads.filter(l => l.stage === 'Lost').length} borderColor="border-l-red-500" />
            <StatsCard icon={PauseCircle} label="Cold/On Hold" value={leads.filter(l => ['Cold', 'On Hold'].includes(l.stage)).length} borderColor="border-l-gray-500" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-md p-5">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Leads by Stage</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={stageData}>
                  <CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="stage" tick={{ fontSize: 10 }} angle={-30} textAnchor="end" height={80} /><YAxis /><Tooltip />
                  <Bar dataKey="count" fill="#E67817" radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white rounded-xl shadow-md p-5">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Source Effectiveness</h3>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {sourceStats.map(s => (
                  <div key={s.source} className="flex items-center gap-3 text-sm">
                    <span className="w-32 truncate text-gray-700 text-xs">{s.source}</span>
                    <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-[#E67817] rounded-full" style={{ width: `${Math.min((s.leads / Math.max(...sourceStats.map(x => x.leads))) * 100, 100)}%` }} />
                    </div>
                    <span className="text-xs text-gray-600 w-8 text-right">{s.leads}</span>
                    <span className="text-xs text-green-600 w-12 text-right">{s.rate}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'inquiries' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatsCard icon={FileSearch} label="Active Inquiries" value={inquiries.filter(i => !['Won', 'Lost', 'On Hold'].includes(i.stage)).length} borderColor="border-l-blue-500" />
            <StatsCard icon={DollarSign} label="Pipeline Value" value={formatCurrency(inquiries.filter(i => !['Won', 'Lost'].includes(i.stage)).reduce((s, i) => s + (i.estimatedValue || 0), 0))} borderColor="border-l-green-500" />
            <StatsCard icon={CheckCircle} label="Won" value={inquiries.filter(i => i.stage === 'Won').length} borderColor="border-l-emerald-500" />
            <StatsCard icon={XCircle} label="Lost" value={inquiries.filter(i => i.stage === 'Lost').length} borderColor="border-l-red-500" />
          </div>
          <div className="bg-white rounded-xl shadow-md p-5">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Inquiry Stage Distribution</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={INQUIRY_STAGES.map(s => ({ name: s, value: inquiries.filter(i => i.stage === s).length })).filter(d => d.value > 0)} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                  {INQUIRY_STAGES.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {tab === 'quotations' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatsCard icon={FileText} label="Total Quotations" value={quotations.length} borderColor="border-l-purple-500" />
            <StatsCard icon={CheckCircle} label="Approved" value={quotations.filter(q => q.status === 'Approved').length} borderColor="border-l-green-500" />
            <StatsCard icon={Clock} label="Pending" value={quotations.filter(q => q.status === 'Pending Approval').length} borderColor="border-l-yellow-500" />
            <StatsCard icon={DollarSign} label="Total Value" value={formatCurrency(quotations.reduce((s, q) => s + (q.grandTotal || 0), 0))} borderColor="border-l-orange-500" />
          </div>
        </div>
      )}

      {tab === 'team' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="px-5 py-4 border-b"><h3 className="text-sm font-semibold text-gray-900">Team Leaderboard</h3></div>
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>{['Rank', 'Name', 'Leads', 'Inquiries', 'Quotations', 'Won', 'Pipeline Value', 'Followups'].map(h => <th key={h} className="px-4 py-2 text-left text-xs font-semibold text-gray-500">{h}</th>)}</tr>
              </thead>
              <tbody>
                {teamPerf.map((tp, i) => (
                  <tr key={tp.name} className="border-b border-gray-50 hover:bg-orange-50/30">
                    <td className="px-4 py-3 text-sm">{i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}</td>
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{tp.name}</td>
                    <td className="px-4 py-3 text-sm">{tp.leads}</td>
                    <td className="px-4 py-3 text-sm">{tp.inquiries}</td>
                    <td className="px-4 py-3 text-sm">{tp.quotations}</td>
                    <td className="px-4 py-3 text-sm">{tp.won}</td>
                    <td className="px-4 py-3 text-sm font-semibold text-[#E67817]">{formatCurrency(tp.pipeline)}</td>
                    <td className="px-4 py-3 text-sm">{tp.followups}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'kra' && (
        <div className="bg-white rounded-xl shadow-md p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">KRA Scorecard — Current Week</h3>
          <div className="space-y-4">
            {users.filter(u => u.role === 'SALES_EXEC').map(u => {
              const userLeads = leads.filter(l => l.assignedTo === u.id && new Date(l.date) > new Date(Date.now() - 7 * 86400000)).length;
              const userFU = followups.filter(f => f.userId === u.id && new Date(f.date) > new Date(Date.now() - 7 * 86400000)).length;
              const leadPct = Math.round((userLeads / 15) * 100);
              const fuPct = Math.round((userFU / 5) * 100);
              return (
                <div key={u.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium text-gray-900">{u.name}</h4>
                    <Badge color={leadPct >= 80 ? 'green' : leadPct >= 50 ? 'yellow' : 'red'}>{leadPct >= 80 ? 'On Track' : leadPct >= 50 ? 'At Risk' : 'Behind'}</Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Leads: {userLeads}/15</p>
                      <div className="w-full h-2 bg-gray-200 rounded-full"><div className={`h-full rounded-full ${leadPct >= 80 ? 'bg-green-500' : leadPct >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{ width: `${Math.min(leadPct, 100)}%` }} /></div>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Followups: {userFU}/5</p>
                      <div className="w-full h-2 bg-gray-200 rounded-full"><div className={`h-full rounded-full ${fuPct >= 80 ? 'bg-green-500' : fuPct >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{ width: `${Math.min(fuPct, 100)}%` }} /></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'gps' && (
        <div className="bg-white rounded-xl shadow-md p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">GPS / Field Activity</h3>
          <div className="space-y-3">
            {users.filter(u => u.role === 'SALES_EXEC').map(u => (
              <div key={u.id} className="flex items-center gap-4 p-3 border rounded-lg">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-[#E67817] font-bold">{u.avatar}</div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{u.name}</p>
                  <p className="text-xs text-gray-500">Last seen: Ahmedabad, Gujarat</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-xs text-green-600">Active</span>
                </div>
                <span className="text-xs text-gray-400">{Math.floor(Math.random() * 10) + 1} min ago</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex justify-end">
        <button onClick={() => {}} className="px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-1"><Download size={14} /> Export Report</button>
      </div>
    </div>
  );
};


// ==================== ADMIN PANEL ====================
const AdminPanel = ({ users, setUsers, products, setProducts, settings, setSettings, geoHistory, auditLog, notifications, currentUser, addToast }) => {
  const [tab, setTab] = useState('users');

  return (
    <div className="space-y-4">
      <div className="flex gap-2 border-b border-gray-200 overflow-x-auto">
        {[
          { id: 'users', label: 'Users' }, { id: 'roles', label: 'Roles' },
          { id: 'products', label: 'Products' }, { id: 'gps', label: 'GPS Tracking' },
          { id: 'kra', label: 'KRA Config' }, { id: 'company', label: 'Company' },
          { id: 'templates', label: 'Templates' }, { id: 'reports', label: 'Reports' },
          { id: 'audit', label: 'Audit Log' },
        ].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} className={`px-4 py-2 text-sm font-medium border-b-2 whitespace-nowrap ${tab === t.id ? 'border-[#E67817] text-[#E67817]' : 'border-transparent text-gray-500'}`}>{t.label}</button>
        ))}
      </div>

      {/* Users Tab */}
      {tab === 'users' && (
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="px-5 py-4 border-b flex justify-between items-center">
            <h3 className="text-sm font-semibold text-gray-900">User Management</h3>
            <button className="px-3 py-1.5 bg-[#E67817] text-white rounded-lg text-xs hover:bg-[#C45F0A]"><Plus size={12} className="inline mr-1" /> Add User</button>
          </div>
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>{['Name', 'Email', 'Role', 'Status', 'Phone', 'Manager', 'Joined'].map(h => <th key={h} className="px-4 py-2 text-left text-xs font-semibold text-gray-500">{h}</th>)}</tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id} className="border-b border-gray-50 hover:bg-orange-50/30">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900 flex items-center gap-2">
                    <div className="w-7 h-7 bg-orange-100 rounded-full flex items-center justify-center text-[#E67817] text-xs font-bold">{u.avatar}</div>
                    {u.name}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">{u.email}</td>
                  <td className="px-4 py-3"><Badge color="orange">{u.role.replace('_', ' ')}</Badge></td>
                  <td className="px-4 py-3"><Badge color={u.status === 'active' ? 'green' : 'red'}>{u.status}</Badge></td>
                  <td className="px-4 py-3 text-sm text-gray-600">{formatPhone(u.phone)}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{users.find(m => m.id === u.reportingManager)?.name || '-'}</td>
                  <td className="px-4 py-3 text-xs text-gray-500">{formatDate(u.joiningDate)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Roles Tab */}
      {tab === 'roles' && (
        <div className="bg-white rounded-xl shadow-md p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Roles & Permissions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(ROLES).map(([key, value]) => (
              <div key={key} className="border border-gray-200 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">{value.replace('_', ' ')}</h4>
                <p className="text-xs text-gray-500 mb-3">{users.filter(u => u.role === key).length} users</p>
                <div className="space-y-1">
                  {['leads', 'inquiry', 'quotation', 'products', 'reports', 'directory', 'users'].map(mod => (
                    <div key={mod} className="flex items-center gap-2 text-xs">
                      <div className={`w-3 h-3 rounded-full ${key === 'SUPER_ADMIN' || (key === 'ADMIN' && mod !== 'users') || (key === 'MANAGER' && ['leads', 'inquiry', 'quotation', 'reports', 'directory'].includes(mod)) || (key === 'SALES_EXEC' && ['leads', 'inquiry', 'quotation', 'directory'].includes(mod)) || (key === 'VIEWER' && ['reports'].includes(mod)) ? 'bg-green-500' : 'bg-gray-300'}`} />
                      <span className="text-gray-600 capitalize">{mod}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Products Tab */}
      {tab === 'products' && (
        <ProductMaster products={products} setProducts={setProducts} addToast={addToast} />
      )}

      {/* GPS Tracking Tab */}
      {tab === 'gps' && (
        <div className="bg-white rounded-xl shadow-md p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Live GPS Tracking</h3>
          <div className="space-y-3">
            {users.filter(u => u.role !== 'VIEWER').map(u => {
              const geo = geoHistory.find(g => g.userId === u.id);
              const minsSinceLastPing = geo ? Math.floor((Date.now() - new Date(geo.timestamp).getTime()) / 60000) : 999;
              const status = minsSinceLastPing < 15 ? 'active' : minsSinceLastPing < 30 ? 'warning' : 'inactive';
              const statusColors = { active: 'text-green-600 bg-green-50', warning: 'text-yellow-600 bg-yellow-50', inactive: 'text-red-600 bg-red-50' };
              const statusDots = { active: 'bg-green-500', warning: 'bg-yellow-500', inactive: 'bg-red-500' };
              return (
                <div key={u.id} className="flex items-center gap-4 p-3 border rounded-lg hover:bg-gray-50">
                  <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-[#E67817] font-bold text-sm">{u.avatar}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-gray-900">{u.name}</p>
                      <Badge color="blue">{u.role.replace('_', ' ')}</Badge>
                    </div>
                    <p className="text-xs text-gray-500">{geo?.address || 'Unknown location'}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${statusDots[status]} ${status === 'active' ? 'animate-pulse' : ''}`} />
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusColors[status]}`}>
                      {status === 'active' ? 'Active' : status === 'warning' ? 'Idle' : 'Inactive'}
                    </span>
                  </div>
                  <span className="text-xs text-gray-400">{geo ? `${minsSinceLastPing}m ago` : 'Never'}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* KRA Config Tab */}
      {tab === 'kra' && (
        <div className="bg-white rounded-xl shadow-md p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">KRA / KPI Configuration</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
            {[
              { key: 'leadsPerWeek', label: 'Lead target per week', type: 'number' },
              { key: 'minFollowupsPerWeek', label: 'Min followups per week', type: 'number' },
              { key: 'minFollowupsBeforeLoss', label: 'Min followups before loss', type: 'number' },
              { key: 'maxDaysBetweenFollowups', label: 'Max days between followups', type: 'number' },
              { key: 'quotationApprovalThreshold', label: 'Quotation approval threshold (₹)', type: 'number' },
              { key: 'officeHoursStart', label: 'Office hours start', type: 'time' },
              { key: 'officeHoursEnd', label: 'Office hours end', type: 'time' },
            ].map(field => (
              <div key={field.key}>
                <label className="block text-sm font-medium text-gray-700 mb-1">{field.label}</label>
                <input type={field.type} value={settings.kra[field.key]} onChange={e => setSettings(prev => ({ ...prev, kra: { ...prev.kra, [field.key]: field.type === 'number' ? Number(e.target.value) : e.target.value } }))} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none" />
              </div>
            ))}
            <div className="md:col-span-2">
              <button onClick={() => addToast('KRA settings saved!', 'success')} className="px-4 py-2 bg-[#E67817] text-white rounded-lg text-sm hover:bg-[#C45F0A]">Save Settings</button>
            </div>
          </div>
        </div>
      )}

      {/* Company Tab */}
      {tab === 'company' && (
        <div className="bg-white rounded-xl shadow-md p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Company Settings</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl">
            {[
              { key: 'name', label: 'Company Name' }, { key: 'gstIn', label: 'GST IN' },
              { key: 'cin', label: 'CIN' }, { key: 'phone', label: 'Phone' },
              { key: 'email', label: 'Email' }, { key: 'website', label: 'Website' },
              { key: 'bankName', label: 'Bank Name' }, { key: 'bankAccount', label: 'Account No' },
              { key: 'bankIfsc', label: 'IFSC Code' }, { key: 'chequeName', label: 'Cheque Name' },
            ].map(field => (
              <div key={field.key}>
                <label className="block text-sm font-medium text-gray-700 mb-1">{field.label}</label>
                <input type="text" value={settings.company[field.key]} onChange={e => setSettings(prev => ({ ...prev, company: { ...prev.company, [field.key]: e.target.value } }))} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none" />
              </div>
            ))}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
              <textarea value={settings.company.address} onChange={e => setSettings(prev => ({ ...prev, company: { ...prev.company, address: e.target.value } }))} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none" rows={2} />
            </div>
            <div className="md:col-span-2">
              <button onClick={() => addToast('Company settings saved!', 'success')} className="px-4 py-2 bg-[#E67817] text-white rounded-lg text-sm hover:bg-[#C45F0A]">Save Settings</button>
            </div>
          </div>
        </div>
      )}

      {/* Templates Tab */}
      {tab === 'templates' && (
        <div className="bg-white rounded-xl shadow-md p-5 space-y-4">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Notification Templates</h3>
          {Object.entries(settings.templates).map(([key, value]) => (
            <div key={key}>
              <label className="block text-sm font-medium text-gray-700 mb-1 capitalize">{key.replace(/([A-Z])/g, ' $1')}</label>
              <textarea value={value} onChange={e => setSettings(prev => ({ ...prev, templates: { ...prev.templates, [key]: e.target.value } }))} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none" rows={2} />
              <p className="text-xs text-gray-400 mt-1">Variables: {'{{name}}, {{project}}, {{date}}, {{time}}, {{contact}}, {{phone}}'}</p>
            </div>
          ))}
          <button onClick={() => addToast('Templates saved!', 'success')} className="px-4 py-2 bg-[#E67817] text-white rounded-lg text-sm hover:bg-[#C45F0A]">Save Templates</button>
        </div>
      )}

      {/* Export Reports Tab */}
      {tab === 'reports' && (
        <div className="bg-white rounded-xl shadow-md p-5 space-y-4">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Export Reports</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {['Lead Report', 'Inquiry Report', 'Quotation Report', 'User Activity', 'KRA Report', 'GPS Report'].map(r => (
              <button key={r} onClick={() => addToast(`${r} downloaded successfully`, 'success')} className="p-4 border border-gray-200 rounded-lg text-left hover:border-orange-300 hover:bg-orange-50/50 transition-colors">
                <Download size={20} className="text-[#E67817] mb-2" />
                <p className="text-sm font-medium text-gray-900">{r}</p>
                <p className="text-xs text-gray-500">Export as CSV</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Audit Log Tab */}
      {tab === 'audit' && (
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="px-5 py-4 border-b"><h3 className="text-sm font-semibold text-gray-900">Audit Log</h3></div>
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>{['User', 'Action', 'Record', 'Details', 'Timestamp', 'Location'].map(h => <th key={h} className="px-4 py-2 text-left text-xs font-semibold text-gray-500">{h}</th>)}</tr>
            </thead>
            <tbody>
              {auditLog.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)).map(log => (
                <tr key={log.id} className="border-b border-gray-50">
                  <td className="px-4 py-2 text-sm text-gray-900">{users.find(u => u.id === log.userId)?.name}</td>
                  <td className="px-4 py-2"><Badge color="blue">{log.action}</Badge></td>
                  <td className="px-4 py-2 text-xs font-mono text-gray-600">{log.record}</td>
                  <td className="px-4 py-2 text-xs text-gray-600">{log.details}</td>
                  <td className="px-4 py-2 text-xs text-gray-500">{formatDate(log.timestamp)} {new Date(log.timestamp).toLocaleTimeString('en-IN', {hour: '2-digit', minute: '2-digit'})}</td>
                  <td className="px-4 py-2 text-xs text-gray-500">{log.location}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

// ==================== PRODUCT MASTER ====================
const ProductMaster = ({ products, setProducts, addToast }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterFamily, setFilterFamily] = useState('');
  const [filterMetal, setFilterMetal] = useState('');

  const families = [...new Set(products.map(p => p.family))];
  const filtered = products.filter(p => {
    if (searchTerm && !p.name.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    if (filterFamily && p.family !== filterFamily) return false;
    if (filterMetal && p.metal !== filterMetal) return false;
    return true;
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} placeholder="Search products..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 outline-none" />
        </div>
        <select value={filterFamily} onChange={e => setFilterFamily(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none">
          <option value="">All Families</option>
          {families.map(f => <option key={f} value={f}>{f}</option>)}
        </select>
        <select value={filterMetal} onChange={e => setFilterMetal(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none">
          <option value="">All Metals</option>
          <option value="GS">GS</option><option value="Aluminium">Aluminium</option>
        </select>
        <span className="text-sm text-gray-500">{filtered.length} products</span>
      </div>
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 sticky top-0">
              <tr>{['ID', 'Product Name', 'Family', 'Metal', 'Size', 'TCT', 'Plain Rate', 'Wooden Rate', 'Status'].map(h => <th key={h} className="px-3 py-2 text-left text-xs font-semibold text-gray-500 whitespace-nowrap">{h}</th>)}</tr>
            </thead>
            <tbody>
              {filtered.slice(0, 50).map(p => (
                <tr key={p.id} className="border-b border-gray-50 hover:bg-orange-50/30">
                  <td className="px-3 py-2 text-xs font-mono text-gray-500">{p.id}</td>
                  <td className="px-3 py-2 text-sm font-medium text-gray-900">{p.name}</td>
                  <td className="px-3 py-2 text-xs text-gray-600">{p.family}</td>
                  <td className="px-3 py-2"><Badge color={p.metal === 'GS' ? 'blue' : 'purple'}>{p.metal}</Badge></td>
                  <td className="px-3 py-2 text-xs text-gray-600">{p.size}</td>
                  <td className="px-3 py-2 text-xs text-gray-600">{p.tct}mm</td>
                  <td className="px-3 py-2 text-xs font-medium">{formatCurrency(p.plainRate)}</td>
                  <td className="px-3 py-2 text-xs font-medium">{p.woodenRate ? formatCurrency(p.woodenRate) : '-'}</td>
                  <td className="px-3 py-2"><Badge color={p.active ? 'green' : 'red'}>{p.active ? 'Active' : 'Inactive'}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};


// ==================== MY PROFILE MODULE ====================
const MyProfile = ({ currentUser, leads, followups, notifications, setUsers, addToast }) => {
  const [tab, setTab] = useState('info');
  const myLeads = leads.filter(l => l.assignedTo === currentUser.id);
  const myFollowups = followups.filter(f => f.userId === currentUser.id);
  const thisWeekLeads = myLeads.filter(l => new Date(l.date) > new Date(Date.now() - 7 * 86400000));

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="bg-gradient-to-r from-[#E67817] to-[#C45F0A] p-6">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-[#E67817] text-3xl font-bold">{currentUser.avatar}</div>
            <div className="text-white">
              <h2 className="text-xl font-bold">{currentUser.name}</h2>
              <p className="text-orange-100">{currentUser.designation} | {currentUser.department}</p>
              <div className="flex items-center gap-2 mt-1">
                <Badge color="orange" className="bg-white/20 text-white">{currentUser.role.replace('_', ' ')}</Badge>
                <span className="flex items-center gap-1 text-xs text-orange-100"><MapPin size={12} /> GPS Active</span>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-4 divide-x border-t">
          {[
            { label: 'My Leads', value: myLeads.length },
            { label: 'This Week', value: thisWeekLeads.length },
            { label: 'Followups', value: myFollowups.length },
            { label: 'Target', value: `${thisWeekLeads.length}/15` },
          ].map(s => (
            <div key={s.label} className="p-4 text-center">
              <p className="text-xl font-bold text-gray-900">{s.value}</p>
              <p className="text-xs text-gray-500">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-2 border-b border-gray-200">
        {['info', 'kra', 'activity', 'password'].map(t => (
          <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 text-sm font-medium border-b-2 ${tab === t ? 'border-[#E67817] text-[#E67817]' : 'border-transparent text-gray-500'}`}>
            {t === 'info' ? 'Personal Info' : t === 'kra' ? 'My KRA' : t === 'activity' ? 'Activity' : 'Password'}
          </button>
        ))}
      </div>

      {tab === 'info' && (
        <div className="bg-white rounded-xl shadow-md p-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { label: 'Full Name', value: currentUser.name },
              { label: 'Email', value: currentUser.email },
              { label: 'Phone', value: formatPhone(currentUser.phone) },
              { label: 'Designation', value: currentUser.designation },
              { label: 'Department', value: currentUser.department },
              { label: 'Role', value: currentUser.role.replace('_', ' ') },
              { label: 'Joining Date', value: formatDate(currentUser.joiningDate) },
            ].map(field => (
              <div key={field.label}>
                <label className="block text-xs text-gray-500 mb-1">{field.label}</label>
                <p className="text-sm font-medium text-gray-900">{field.value}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'kra' && (
        <div className="bg-white rounded-xl shadow-md p-5 space-y-4">
          <h3 className="font-semibold text-gray-900">My KRA Dashboard</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="border rounded-lg p-4">
              <p className="text-xs text-gray-500 mb-2">Leads This Week</p>
              <p className="text-3xl font-bold text-gray-900">{thisWeekLeads.length}<span className="text-sm font-normal text-gray-500">/15</span></p>
              <div className="mt-2 w-full h-3 bg-gray-200 rounded-full">
                <div className={`h-full rounded-full transition-all ${thisWeekLeads.length >= 12 ? 'bg-green-500' : thisWeekLeads.length >= 8 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{ width: `${Math.min((thisWeekLeads.length / 15) * 100, 100)}%` }} />
              </div>
            </div>
            <div className="border rounded-lg p-4">
              <p className="text-xs text-gray-500 mb-2">Followups This Week</p>
              <p className="text-3xl font-bold text-gray-900">{myFollowups.filter(f => new Date(f.date) > new Date(Date.now() - 7*86400000)).length}<span className="text-sm font-normal text-gray-500">/5</span></p>
              <div className="mt-2 w-full h-3 bg-gray-200 rounded-full">
                <div className="h-full bg-green-500 rounded-full" style={{ width: `${Math.min((myFollowups.filter(f => new Date(f.date) > new Date(Date.now() - 7*86400000)).length / 5) * 100, 100)}%` }} />
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'activity' && (
        <div className="bg-white rounded-xl shadow-md p-5">
          <h3 className="font-semibold text-gray-900 mb-4">My Recent Activity</h3>
          <div className="space-y-3">
            {myFollowups.sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 10).map(f => {
              const record = leads.find(l => l.id === f.leadId) || { project: 'Unknown' };
              return (
                <div key={f.id} className="flex items-start gap-3 p-2 rounded hover:bg-gray-50">
                  <div className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center">
                    <PhoneCall size={14} className="text-[#E67817]" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-700">{f.method} with {record.project}</p>
                    <p className="text-xs text-gray-400">{formatDate(f.date)} at {formatTime(f.time)}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'password' && (
        <div className="bg-white rounded-xl shadow-md p-5 max-w-md">
          <h3 className="font-semibold text-gray-900 mb-4">Change Password</h3>
          <div className="space-y-3">
            <div><label className="block text-xs text-gray-600 mb-1">Current Password</label><input type="password" className="w-full px-3 py-2 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-orange-500" /></div>
            <div><label className="block text-xs text-gray-600 mb-1">New Password</label><input type="password" className="w-full px-3 py-2 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-orange-500" /></div>
            <div><label className="block text-xs text-gray-600 mb-1">Confirm New Password</label><input type="password" className="w-full px-3 py-2 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-orange-500" /></div>
            <button onClick={() => addToast('Password changed successfully!', 'success')} className="px-4 py-2 bg-[#E67817] text-white rounded-lg text-sm hover:bg-[#C45F0A]">Update Password</button>
          </div>
        </div>
      )}
    </div>
  );
};

// ==================== GLOBAL SEARCH ====================
const GlobalSearch = ({ isOpen, onClose, leads, inquiries, quotations, setActiveTab, setSearchDetail }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => { if (isOpen && inputRef.current) inputRef.current.focus(); }, [isOpen]);

  if (!isOpen) return null;

  const q = query.toLowerCase();
  const results = {
    leads: query.length >= 2 ? leads.filter(l => l.project?.toLowerCase().includes(q) || l.company?.toLowerCase().includes(q) || l.contacts?.[0]?.name?.toLowerCase().includes(q)).slice(0, 5) : [],
    inquiries: query.length >= 2 ? inquiries.filter(i => i.project?.toLowerCase().includes(q) || i.company?.toLowerCase().includes(q)).slice(0, 5) : [],
    quotations: query.length >= 2 ? quotations.filter(qt => qt.quotationNo?.toLowerCase().includes(q) || qt.client?.toLowerCase().includes(q)).slice(0, 5) : [],
  };
  const totalResults = results.leads.length + results.inquiries.length + results.quotations.length;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20" onClick={onClose}>
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[60vh] flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="flex items-center gap-3 px-4 py-3 border-b">
          <Search size={18} className="text-gray-400" />
          <input ref={inputRef} type="text" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search leads, inquiries, quotations..." className="flex-1 text-sm outline-none" onKeyDown={e => e.key === 'Escape' && onClose()} />
          <kbd className="text-xs text-gray-400 border rounded px-1.5 py-0.5">ESC</kbd>
        </div>
        <div className="overflow-y-auto p-2">
          {totalResults === 0 && query.length >= 2 && <p className="text-center text-sm text-gray-500 py-8">No results found</p>}
          {results.leads.length > 0 && (
            <div className="mb-2">
              <p className="text-xs font-semibold text-gray-400 px-3 py-1">LEADS</p>
              {results.leads.map(l => (
                <button key={l.id} onClick={() => { onClose(); setActiveTab('leads'); }} className="w-full text-left px-3 py-2 rounded-lg hover:bg-orange-50 flex items-center gap-3">
                  <Clipboard size={14} className="text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">{l.project}</p>
                    <p className="text-xs text-gray-500">{l.company} — {l.city}</p>
                  </div>
                  <span className={`ml-auto rounded-full px-2 py-0.5 text-xs font-semibold ${getStageColor(l.stage)}`}>{l.stage}</span>
                </button>
              ))}
            </div>
          )}
          {results.inquiries.length > 0 && (
            <div className="mb-2">
              <p className="text-xs font-semibold text-gray-400 px-3 py-1">INQUIRIES</p>
              {results.inquiries.map(i => (
                <button key={i.id} onClick={() => { onClose(); setActiveTab('inquiries'); }} className="w-full text-left px-3 py-2 rounded-lg hover:bg-orange-50 flex items-center gap-3">
                  <FileSearch size={14} className="text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">{i.project}</p>
                    <p className="text-xs text-gray-500">{i.company}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
          {results.quotations.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-gray-400 px-3 py-1">QUOTATIONS</p>
              {results.quotations.map(qt => (
                <button key={qt.id} onClick={() => { onClose(); setActiveTab('quotations'); }} className="w-full text-left px-3 py-2 rounded-lg hover:bg-orange-50 flex items-center gap-3">
                  <FileText size={14} className="text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">{qt.quotationNo}</p>
                    <p className="text-xs text-gray-500">{qt.client} — {formatCurrency(qt.grandTotal)}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};


// ==================== MAIN APP COMPONENT ====================
const App = () => {
  const seed = useMemo(() => createSeedData(), []);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [loginTime, setLoginTime] = useState(null);
  const [loginLocation, setLoginLocation] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  // Data state
  const [users, setUsers] = useState(seed.users);
  const [leads, setLeads] = useState(seed.leads);
  const [inquiries, setInquiries] = useState(seed.inquiries);
  const [quotations, setQuotations] = useState(seed.quotations);
  const [followups, setFollowups] = useState(seed.followups);
  const [notifications, setNotifications] = useState(seed.notifications);
  const [products, setProducts] = useState(seed.products);
  const [geoHistory, setGeoHistory] = useState(seed.geoHistory);
  const [auditLog, setAuditLog] = useState(seed.auditLog);
  const [settings, setSettings] = useState(seed.settings);

  // Toast
  const [toasts, setToasts] = useState([]);
  const addToast = useCallback((message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4000);
  }, []);
  const removeToast = useCallback((id) => setToasts(prev => prev.filter(t => t.id !== id)), []);

  // GPS simulation - every 15 minutes
  useEffect(() => {
    if (!isLoggedIn) return;
    const interval = setInterval(() => {
      setGeoHistory(prev => [
        ...prev.filter(g => g.userId !== currentUser?.id),
        { userId: currentUser?.id, timestamp: new Date().toISOString(), lat: 23.0225 + (Math.random() - 0.5) * 0.02, lng: 72.5714 + (Math.random() - 0.5) * 0.02, address: 'Ahmedabad, Gujarat', accuracy: Math.floor(Math.random() * 15) + 5 }
      ]);
    }, 900000); // 15 minutes
    return () => clearInterval(interval);
  }, [isLoggedIn, currentUser]);

  // Keyboard shortcut for search
  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); setShowSearch(true); }
      if (e.key === 'Escape') setShowSearch(false);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const handleLogin = (email, password, location, officeHours) => {
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
      addToast('Invalid email or password', 'error');
      return;
    }
    setCurrentUser(user);
    setIsLoggedIn(true);
    setLoginTime(new Date().toISOString());
    setLoginLocation(location);
    addToast(`Welcome back, ${user.name}! Logged in from ${location.address}`, 'success');
    if (!officeHours) {
      setTimeout(() => addToast('You are logging in outside office hours (10:00 AM - 6:30 PM). This has been recorded.', 'warning'), 1500);
    }
    // Add GPS entry
    setGeoHistory(prev => [...prev, { userId: user.id, timestamp: new Date().toISOString(), lat: location.lat, lng: location.lng, address: location.address, accuracy: 10 }]);
    // Add audit log
    setAuditLog(prev => [...prev, { id: generateId('AUD'), userId: user.id, action: 'auth.login', record: user.email, details: `Logged in from ${location.address}`, timestamp: new Date().toISOString(), location: location.address }]);
  };

  const handleLogout = () => {
    setAuditLog(prev => [...prev, { id: generateId('AUD'), userId: currentUser.id, action: 'auth.logout', record: currentUser.email, details: 'User logged out', timestamp: new Date().toISOString(), location: loginLocation?.address || 'Unknown' }]);
    setIsLoggedIn(false);
    setCurrentUser(null);
    setActiveTab('dashboard');
    addToast('Logged out successfully', 'info');
  };

  if (!isLoggedIn) {
    return (
      <>
        <LoginScreen onLogin={handleLogin} toast={addToast} />
        <Toast toasts={toasts} removeToast={removeToast} />
      </>
    );
  }

  return (
    <AuthContext.Provider value={{ currentUser, loginTime, loginLocation }}>
      <AppContext.Provider value={{ users, leads, inquiries, quotations, followups, notifications, products, settings }}>
        <div className="min-h-screen bg-gray-50">
          <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} currentUser={currentUser} sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} notifications={notifications} leads={leads} quotations={quotations} />

          <div className="lg:ml-64">
            <Header activeTab={activeTab} currentUser={currentUser} onMenuClick={() => setSidebarOpen(true)} notifications={notifications} onSearch={() => setShowSearch(true)} onLogout={handleLogout} />

            <main className="p-4 lg:p-6">
              {activeTab === 'dashboard' && (
                <Dashboard leads={leads} inquiries={inquiries} quotations={quotations} followups={followups} users={users} currentUser={currentUser} setActiveTab={setActiveTab} />
              )}
              {activeTab === 'leads' && (
                <LeadManagement leads={leads} setLeads={setLeads} users={users} currentUser={currentUser} followups={followups} setFollowups={setFollowups} inquiries={inquiries} setInquiries={setInquiries} notifications={notifications} setNotifications={setNotifications} addToast={addToast} auditLog={auditLog} setAuditLog={setAuditLog} />
              )}
              {activeTab === 'inquiries' && (
                <InquiryModule inquiries={inquiries} setInquiries={setInquiries} leads={leads} users={users} currentUser={currentUser} followups={followups} setFollowups={setFollowups} addToast={addToast} />
              )}
              {activeTab === 'quotations' && (
                <QuotationModule quotations={quotations} setQuotations={setQuotations} inquiries={inquiries} users={users} currentUser={currentUser} products={products} addToast={addToast} notifications={notifications} setNotifications={setNotifications} />
              )}
              {activeTab === 'directory' && (
                <DirectoryModule leads={leads} inquiries={inquiries} users={users} currentUser={currentUser} addToast={addToast} auditLog={auditLog} setAuditLog={setAuditLog} />
              )}
              {activeTab === 'reports' && (
                <ReportsModule leads={leads} inquiries={inquiries} quotations={quotations} followups={followups} users={users} />
              )}
              {activeTab === 'admin' && ['SUPER_ADMIN', 'ADMIN'].includes(currentUser.role) && (
                <AdminPanel users={users} setUsers={setUsers} products={products} setProducts={setProducts} settings={settings} setSettings={setSettings} geoHistory={geoHistory} auditLog={auditLog} notifications={notifications} currentUser={currentUser} addToast={addToast} />
              )}
              {activeTab === 'notifications' && (
                <NotificationCenter notifications={notifications} setNotifications={setNotifications} currentUser={currentUser} />
              )}
              {activeTab === 'profile' && (
                <MyProfile currentUser={currentUser} leads={leads} followups={followups} notifications={notifications} setUsers={setUsers} addToast={addToast} />
              )}
            </main>

            {/* Mobile Bottom Tab Bar */}
            <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-30">
              <div className="flex items-center justify-around py-2">
                {[
                  { id: 'dashboard', icon: Home, label: 'Home' },
                  { id: 'leads', icon: Clipboard, label: 'Leads' },
                  { id: 'inquiries', icon: FileSearch, label: 'Inquiries' },
                  { id: 'quotations', icon: FileText, label: 'Quotes' },
                  { id: 'more', icon: MoreHorizontal, label: 'More' },
                ].map(item => (
                  <button key={item.id} onClick={() => item.id === 'more' ? setSidebarOpen(true) : setActiveTab(item.id)}
                    className={`flex flex-col items-center gap-0.5 px-2 py-1 ${activeTab === item.id ? 'text-[#E67817]' : 'text-gray-500'}`}>
                    <item.icon size={18} />
                    <span className="text-xs">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <GlobalSearch isOpen={showSearch} onClose={() => setShowSearch(false)} leads={leads} inquiries={inquiries} quotations={quotations} setActiveTab={setActiveTab} />
          <Toast toasts={toasts} removeToast={removeToast} />
        </div>
      </AppContext.Provider>
    </AuthContext.Provider>
  );
};

export default App;

