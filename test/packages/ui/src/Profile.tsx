import React, { useState } from 'react';
import Modal from './Modal';
import FormLayout from './FormLayout';
import { getValidationSchema } from '@payrise/utils';

const Profile: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'profile' | 'bank' | 'pin'>('profile');
  const [isAddBankModalOpen, setIsAddBankModalOpen] = useState(false);
  const [isSetPinModalOpen, setIsSetPinModalOpen] = useState(false);
  const [isEditProfileModalOpen, setIsEditProfileModalOpen] = useState(false);

  // User profile data
  const userProfile = {
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@payrise.com',
    phone: '+91 98765 43210',
    role: 'Master Distributor',
    joinDate: '2023-06-15',
    wallet: 450000,
    avatar: 'RK',
    address: '123, MG Road, Bangalore, Karnataka - 560001',
    status: 'active',
    kycVerified: true,
    hasPinSet: true
  };

  // Bank accounts data
  const bankAccounts = [
    {
      id: '1',
      bankName: 'State Bank of India',
      accountNumber: '1234567890',
      ifscCode: 'SBIN0001234',
      accountHolderName: 'Rajesh Kumar',
      isPrimary: true,
      verified: true
    },
    {
      id: '2',
      bankName: 'HDFC Bank',
      accountNumber: '9876543210',
      ifscCode: 'HDFC0002345',
      accountHolderName: 'Rajesh Kumar',
      isPrimary: false,
      verified: true
    }
  ];

  // Edit profile validation schema
  const profileSchema = getValidationSchema(['name', 'email', 'phone']);

  // Add bank validation schema
  const bankSchema = getValidationSchema(['name', 'email', 'phone']);

  // Set PIN validation schema
  const pinSchema = getValidationSchema(['password', 'confirmPassword']);

  // Form fields for edit profile
  const profileFormFields = [
    {
      label: 'Full Name',
      name: 'name',
      type: 'text' as const,
      placeholder: 'Enter full name'
    },
    {
      label: 'Email Address',
      name: 'email',
      type: 'email' as const,
      placeholder: 'Enter email address'
    },
    {
      label: 'Mobile Number',
      name: 'phone',
      type: 'text' as const,
      placeholder: 'Enter mobile number'
    }
  ];

  // Form fields for add bank
  const bankFormFields = [
    {
      label: 'Bank Name',
      name: 'bankName',
      type: 'text' as const,
      placeholder: 'Enter bank name'
    },
    {
      label: 'Account Holder Name',
      name: 'accountHolderName',
      type: 'text' as const,
      placeholder: 'Enter account holder name'
    },
    {
      label: 'Account Number',
      name: 'accountNumber',
      type: 'text' as const,
      placeholder: 'Enter account number'
    },
    {
      label: 'Confirm Account Number',
      name: 'confirmAccountNumber',
      type: 'text' as const,
      placeholder: 'Re-enter account number'
    },
    {
      label: 'IFSC Code',
      name: 'ifscCode',
      type: 'text' as const,
      placeholder: 'Enter IFSC code'
    }
  ];

  // Form fields for set transaction PIN
  const pinFormFields = [
    {
      label: 'New Transaction PIN',
      name: 'password',
      type: 'password' as const,
      placeholder: 'Enter 4-digit PIN',
      maxLength: 4
    },
    {
      label: 'Confirm Transaction PIN',
      name: 'confirmPassword',
      type: 'password' as const,
      placeholder: 'Re-enter PIN',
      maxLength: 4
    }
  ];

  const handleEditProfile = (data: any) => {
    console.log('Edit profile:', data);
    setIsEditProfileModalOpen(false);
  };

  const handleAddBank = (data: any) => {
    console.log('Add bank:', data);
    setIsAddBankModalOpen(false);
  };

  const handleSetPin = (data: any) => {
    console.log('Set PIN:', data);
    setIsSetPinModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600 rounded-2xl shadow-2xl p-6 overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full -ml-40 -mb-40"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-6">
            {/* Avatar */}
            <div className="w-24 h-24 bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center text-white text-3xl font-bold border-4 border-white/30 shadow-2xl">
              {userProfile.avatar}
            </div>
            
            {/* Profile Info */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-white">{userProfile.name}</h1>
                {userProfile.kycVerified && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-green-500/30 text-white border border-green-400/50">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Verified
                  </span>
                )}
              </div>
              <p className="text-purple-100 text-lg mb-1">{userProfile.role}</p>
              <div className="flex items-center gap-4 text-white/80 text-sm">
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  {userProfile.email}
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  {userProfile.phone}
                </span>
              </div>
            </div>

            {/* Action Button */}
            <button
              onClick={() => setIsEditProfileModalOpen(true)}
              className="bg-white text-indigo-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition shadow-lg"
            >
              Edit Profile
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex-1 px-6 py-4 text-sm font-semibold transition ${
              activeTab === 'profile'
                ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50/50'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              My Profile
            </div>
          </button>
          <button
            onClick={() => setActiveTab('bank')}
            className={`flex-1 px-6 py-4 text-sm font-semibold transition ${
              activeTab === 'bank'
                ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50/50'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
              Bank Accounts
            </div>
          </button>
          <button
            onClick={() => setActiveTab('pin')}
            className={`flex-1 px-6 py-4 text-sm font-semibold transition ${
              activeTab === 'pin'
                ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50/50'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Transaction PIN
            </div>
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {/* My Profile Tab */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Personal Information */}
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    Personal Information
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs text-gray-600 font-medium mb-1">Full Name</p>
                      <p className="text-sm text-gray-900 font-semibold">{userProfile.name}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 font-medium mb-1">Email Address</p>
                      <p className="text-sm text-gray-900 font-semibold">{userProfile.email}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 font-medium mb-1">Mobile Number</p>
                      <p className="text-sm text-gray-900 font-semibold">{userProfile.phone}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 font-medium mb-1">Address</p>
                      <p className="text-sm text-gray-900 font-semibold">{userProfile.address}</p>
                    </div>
                  </div>
                </div>

                {/* Account Information */}
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-100">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    Account Information
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs text-gray-600 font-medium mb-1">Role</p>
                      <p className="text-sm text-gray-900 font-semibold">{userProfile.role}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 font-medium mb-1">Member Since</p>
                      <p className="text-sm text-gray-900 font-semibold">{new Date(userProfile.joinDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 font-medium mb-1">Wallet Balance</p>
                      <p className="text-2xl text-green-600 font-bold">₹{userProfile.wallet.toLocaleString('en-IN')}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 font-medium mb-1">KYC Status</p>
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700 border border-green-200">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        Verified
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Bank Accounts Tab */}
          {activeTab === 'bank' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900">Saved Bank Accounts</h3>
                <button
                  onClick={() => setIsAddBankModalOpen(true)}
                  className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-6 py-2.5 rounded-xl font-semibold hover:shadow-lg transition flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  Add Bank Account
                </button>
              </div>

              <div className="space-y-4">
                {bankAccounts.map((account) => (
                  <div key={account.id} className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-6 border border-gray-200 hover:shadow-lg transition">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="text-lg font-bold text-gray-900">{account.bankName}</h4>
                            {account.isPrimary && (
                              <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-semibold rounded-full">Primary</span>
                            )}
                            {account.verified && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
                                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                                Verified
                              </span>
                            )}
                          </div>
                          <div className="space-y-1 text-sm">
                            <p className="text-gray-600">
                              <span className="font-medium">Account Holder:</span> {account.accountHolderName}
                            </p>
                            <p className="text-gray-600">
                              <span className="font-medium">Account Number:</span> ****{account.accountNumber.slice(-4)}
                            </p>
                            <p className="text-gray-600">
                              <span className="font-medium">IFSC Code:</span> {account.ifscCode}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {!account.isPrimary && (
                          <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition" title="Set as Primary">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </button>
                        )}
                        <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition" title="Delete">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Transaction PIN Tab */}
          {activeTab === 'pin' && (
            <div className="max-w-2xl mx-auto">
              <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-8 border border-purple-100">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-4 shadow-lg">
                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Transaction PIN Security</h3>
                  <p className="text-gray-600">Protect your transactions with a secure 4-digit PIN</p>
                </div>

                <div className="bg-white rounded-xl p-6 mb-6">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${userProfile.hasPinSet ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'}`}>
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {userProfile.hasPinSet ? (
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        ) : (
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        )}
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-gray-900 mb-1">PIN Status</h4>
                      <p className={`text-sm font-semibold ${userProfile.hasPinSet ? 'text-green-600' : 'text-yellow-600'}`}>
                        {userProfile.hasPinSet ? 'Transaction PIN is active and secure' : 'Transaction PIN not set'}
                      </p>
                      <p className="text-xs text-gray-600 mt-1">
                        {userProfile.hasPinSet 
                          ? 'Your transactions are protected with a secure PIN' 
                          : 'Set a PIN to secure your transactions'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <button
                    onClick={() => setIsSetPinModalOpen(true)}
                    className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-4 rounded-xl font-semibold hover:shadow-lg transition flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                    </svg>
                    {userProfile.hasPinSet ? 'Change Transaction PIN' : 'Set Transaction PIN'}
                  </button>

                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                    <h5 className="text-sm font-bold text-blue-900 mb-2 flex items-center gap-2">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                      </svg>
                      Security Tips
                    </h5>
                    <ul className="text-xs text-blue-800 space-y-1 ml-6 list-disc">
                      <li>Use a unique 4-digit PIN that you can remember</li>
                      <li>Never share your transaction PIN with anyone</li>
                      <li>Change your PIN regularly for better security</li>
                      <li>Don't use obvious PINs like 1234 or your birth year</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Edit Profile Modal */}
      <Modal
        isOpen={isEditProfileModalOpen}
        onClose={() => setIsEditProfileModalOpen(false)}
        title="Edit Profile"
        maxWidth="md"
      >
        <FormLayout
          formFields={profileFormFields}
          defaultValue={{
            name: userProfile.name,
            email: userProfile.email,
            phone: userProfile.phone
          }}
          schema={profileSchema}
          onSubmit={handleEditProfile}
          submitButtonText="Save Changes"
          colConfig={{
            name: 12,
            email: 12,
            phone: 12
          }}
          buttonConfig={{
            variant: 'primary',
            className: 'w-full bg-gradient-to-r from-indigo-600 to-blue-600 hover:shadow-lg',
            title: 'Save Changes'
          }}
        />
      </Modal>

      {/* Add Bank Account Modal */}
      <Modal
        isOpen={isAddBankModalOpen}
        onClose={() => setIsAddBankModalOpen(false)}
        title="Add Bank Account"
        maxWidth="md"
      >
        <FormLayout
          formFields={bankFormFields}
          defaultValue={{}}
          schema={bankSchema}
          onSubmit={handleAddBank}
          submitButtonText="Add Bank Account"
          colConfig={{
            bankName: 12,
            accountHolderName: 12,
            accountNumber: 12,
            confirmAccountNumber: 12,
            ifscCode: 12
          }}
          buttonConfig={{
            variant: 'primary',
            className: 'w-full bg-gradient-to-r from-indigo-600 to-blue-600 hover:shadow-lg',
            title: 'Add Bank Account'
          }}
        />
      </Modal>

      {/* Set Transaction PIN Modal */}
      <Modal
        isOpen={isSetPinModalOpen}
        onClose={() => setIsSetPinModalOpen(false)}
        title={userProfile.hasPinSet ? 'Change Transaction PIN' : 'Set Transaction PIN'}
        maxWidth="sm"
      >
        <FormLayout
          formFields={pinFormFields}
          defaultValue={{}}
          schema={pinSchema}
          onSubmit={handleSetPin}
          submitButtonText={userProfile.hasPinSet ? 'Change PIN' : 'Set PIN'}
          colConfig={{
            password: 12,
            confirmPassword: 12
          }}
          buttonConfig={{
            variant: 'primary',
            className: 'w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:shadow-lg',
            title: userProfile.hasPinSet ? 'Change PIN' : 'Set PIN'
          }}
        />
      </Modal>
    </div>
  );
};

export default Profile;
