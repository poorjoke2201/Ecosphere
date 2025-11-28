import React, { useState, useEffect } from 'react';
import { billAPI } from '../utils/api';
import { Upload, FileText, Calendar, DollarSign, Home, Zap, Car, Droplets, Wind, AlertCircle, CheckCircle, Plus, X } from 'lucide-react';

const UploadBill = () => {
  // Color palette - matching Dashboard, Navbar, and Footer
  const palette = {
    cream: '#f5f3ed',
    lightGreen: '#a3b18a',
    sage: '#88a382',
    fern: '#588157',
    pine: '#3a5a40',
    forest: '#344e41',
    deepForest: '#2d4333'
  };

  const [formData, setFormData] = useState({
    type: 'electricity',
    units: '',
    amount: '',
    billingPeriod: {
      start: '',
      end: ''
    },
    appliances: [],
    hourlyData: []
  });

  const [newAppliance, setNewAppliance] = useState({
    name: '',
    units: '',
    hoursPerDay: ''
  });

  const [hourlyConsumption, setHourlyConsumption] = useState(
    Array.from({ length: 24 }, (_, i) => ({ hour: i, consumption: '' }))
  );

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [bills, setBills] = useState([]);

  const billTypes = [
    { value: 'electricity', label: 'Electricity', icon: Zap },
    { value: 'gas', label: 'Gas', icon: Home },
    { value: 'water', label: 'Water', icon: Droplets },
    { value: 'fuel', label: 'Fuel', icon: Car },
    { value: 'renewable', label: 'Renewable Energy', icon: Wind }
  ];

  useEffect(() => {
    fetchRecentBills();
  }, []);

  const fetchRecentBills = async () => {
    try {
      const response = await billAPI.getBills({ limit: 10 });
      setBills(response.data.data.bills || []);
    } catch (error) {
      console.error('Error fetching bills:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
    setError('');
  };

  const handleApplianceChange = (e) => {
    const { name, value } = e.target;
    setNewAppliance(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const addAppliance = () => {
    if (newAppliance.name && newAppliance.units && newAppliance.hoursPerDay) {
      setFormData(prev => ({
        ...prev,
        appliances: [...prev.appliances, newAppliance]
      }));
      setNewAppliance({ name: '', units: '', hoursPerDay: '' });
    }
  };

  const removeAppliance = (index) => {
    setFormData(prev => ({
      ...prev,
      appliances: prev.appliances.filter((_, i) => i !== index)
    }));
  };

  const handleHourlyChange = (index, value) => {
    const updatedHourly = [...hourlyConsumption];
    updatedHourly[index].consumption = value;
    setHourlyConsumption(updatedHourly);
    setFormData(prev => ({
      ...prev,
      hourlyData: updatedHourly.filter(h => h.consumption !== '')
    }));
  };

  const validateForm = () => {
    if (!formData.units || formData.units <= 0) {
      setError('Please enter valid units consumed');
      return false;
    }
    if (!formData.amount || formData.amount <= 0) {
      setError('Please enter valid bill amount');
      return false;
    }
    if (!formData.billingPeriod.start || !formData.billingPeriod.end) {
      setError('Please select billing period');
      return false;
    }
    if (new Date(formData.billingPeriod.start) >= new Date(formData.billingPeriod.end)) {
      setError('End date must be after start date');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setLoading(true);
      setError('');
      
      const allowedAppliances = ['AC','Refrigerator','TV','Fan','Water Heater','Washing Machine','Microwave','Laptop','Desktop','Iron','Router','Lights'];
      const appliances = (formData.appliances || [])
        .filter(app => allowedAppliances.includes(app.name))
        .map(app => ({
          name: app.name,
          quantity: 1,
          avgHoursPerDay: parseFloat(app.hoursPerDay || '0')
        }));

      const hourlyData = (formData.hourlyData || []).map(h => ({
        hour: h.hour,
        consumption: parseFloat(h.consumption || '0')
      }));

      const submissionData = {
        billType: appliances.length > 0 ? 'old' : 'smart',
        totalUnits: parseFloat(formData.units),
        billAmount: parseFloat(formData.amount),
        billingPeriod: {
          startDate: formData.billingPeriod.start,
          endDate: formData.billingPeriod.end
        },
        appliances,
        hourlyData
      };

      await billAPI.uploadBill(submissionData);
      setSuccess(true);
      fetchRecentBills();
      
      setFormData({
        type: 'electricity',
        units: '',
        amount: '',
        billingPeriod: { start: '', end: '' },
        appliances: [],
        hourlyData: []
      });
      setHourlyConsumption(Array.from({ length: 24 }, (_, i) => ({ hour: i, consumption: '' })));
      
      setTimeout(() => setSuccess(false), 5000);
    } catch (error) {
      setError(error.message || 'Failed to upload bill');
    } finally {
      setLoading(false);
    }
  };

  const BillTypeCard = ({ type, isSelected, onClick }) => {
    const Icon = type.icon;
    return (
      <div
        onClick={onClick}
        className="p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 hover:shadow-md"
        style={{
          borderColor: isSelected ? palette.fern : '#e5e7eb',
          background: isSelected ? palette.cream : 'white'
        }}
      >
        <Icon 
          className="w-8 h-8 mb-2" 
          style={{ color: isSelected ? palette.fern : palette.sage }}
        />
        <p 
          className="text-sm font-medium" 
          style={{ color: isSelected ? palette.forest : palette.sage }}
        >
          {type.label}
        </p>
      </div>
    );
  };

  return (
    <div className="min-h-screen" style={{ background: palette.cream }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2" style={{ color: palette.deepForest }}>
            Upload Utility Bill
          </h1>
          <p style={{ color: palette.sage }}>
            Track your energy consumption and carbon footprint by uploading your utility bills
          </p>
        </div>

        {/* Success Message */}
        {success && (
          <div className="mb-6 border rounded-xl p-4 flex items-start" style={{ background: '#f0fdf4', borderColor: '#86efac' }}>
            <CheckCircle className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5" style={{ color: '#16a34a' }} />
            <p style={{ color: '#15803d' }}>
              Bill uploaded successfully! Your carbon footprint has been updated.
            </p>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-6 border rounded-xl p-4 flex items-start" style={{ background: '#fef2f2', borderColor: '#fca5a5' }}>
            <AlertCircle className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5" style={{ color: '#dc2626' }} />
            <p style={{ color: '#b91c1c' }}>{error}</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Upload Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border p-8" style={{ borderColor: '#e8e4da' }}>
              <h2 className="text-xl font-semibold mb-6" style={{ color: palette.deepForest }}>
                Bill Information
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Bill Type Selection */}
                <div>
                  <label className="block text-sm font-semibold mb-4" style={{ color: palette.forest }}>
                    Bill Type
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {billTypes.map((type) => (
                      <BillTypeCard
                        key={type.value}
                        type={type}
                        isSelected={formData.type === type.value}
                        onClick={() => setFormData(prev => ({ ...prev, type: type.value }))}
                      />
                    ))}
                  </div>
                </div>

                {/* Basic Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="units" className="block text-sm font-semibold mb-2" style={{ color: palette.forest }}>
                      Units Consumed
                    </label>
                    <input
                      type="number"
                      id="units"
                      name="units"
                      value={formData.units}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all"
                      style={{ borderColor: '#e8e4da' }}
                      onFocus={(e) => e.target.style.borderColor = palette.fern}
                      onBlur={(e) => e.target.style.borderColor = '#e8e4da'}
                      placeholder="e.g., 500"
                      required
                      min="0"
                      step="0.01"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="amount" className="block text-sm font-semibold mb-2" style={{ color: palette.forest }}>
                      Bill Amount ($)
                    </label>
                    <input
                      type="number"
                      id="amount"
                      name="amount"
                      value={formData.amount}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all"
                      style={{ borderColor: '#e8e4da' }}
                      onFocus={(e) => e.target.style.borderColor = palette.fern}
                      onBlur={(e) => e.target.style.borderColor = '#e8e4da'}
                      placeholder="e.g., 120.50"
                      required
                      min="0"
                      step="0.01"
                    />
                  </div>
                </div>

                {/* Billing Period */}
                <div>
                  <label className="block text-sm font-semibold mb-4" style={{ color: palette.forest }}>
                    Billing Period
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="billingPeriod.start" className="block text-xs font-medium mb-2" style={{ color: palette.sage }}>
                        Start Date
                      </label>
                      <input
                        type="date"
                        id="billingPeriod.start"
                        name="billingPeriod.start"
                        value={formData.billingPeriod.start}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all"
                        style={{ borderColor: '#e8e4da' }}
                        onFocus={(e) => e.target.style.borderColor = palette.fern}
                        onBlur={(e) => e.target.style.borderColor = '#e8e4da'}
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="billingPeriod.end" className="block text-xs font-medium mb-2" style={{ color: palette.sage }}>
                        End Date
                      </label>
                      <input
                        type="date"
                        id="billingPeriod.end"
                        name="billingPeriod.end"
                        value={formData.billingPeriod.end}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all"
                        style={{ borderColor: '#e8e4da' }}
                        onFocus={(e) => e.target.style.borderColor = palette.fern}
                        onBlur={(e) => e.target.style.borderColor = '#e8e4da'}
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Appliances */}
                <div>
                  <label className="block text-sm font-semibold mb-4" style={{ color: palette.forest }}>
                    Major Appliances <span style={{ color: palette.sage }}>(Optional)</span>
                  </label>
                  
                  {/* Add Appliance Form */}
                  <div className="rounded-xl p-5 mb-4" style={{ background: palette.cream }}>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <input
                        type="text"
                        name="name"
                        value={newAppliance.name}
                        onChange={handleApplianceChange}
                        placeholder="Appliance name"
                        className="px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all"
                        style={{ borderColor: '#e8e4da', background: 'white' }}
                        onFocus={(e) => e.target.style.borderColor = palette.fern}
                        onBlur={(e) => e.target.style.borderColor = '#e8e4da'}
                      />
                      <input
                        type="number"
                        name="units"
                        value={newAppliance.units}
                        onChange={handleApplianceChange}
                        placeholder="Units consumed"
                        className="px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all"
                        style={{ borderColor: '#e8e4da', background: 'white' }}
                        onFocus={(e) => e.target.style.borderColor = palette.fern}
                        onBlur={(e) => e.target.style.borderColor = '#e8e4da'}
                        min="0"
                        step="0.01"
                      />
                      <div className="flex space-x-2">
                        <input
                          type="number"
                          name="hoursPerDay"
                          value={newAppliance.hoursPerDay}
                          onChange={handleApplianceChange}
                          placeholder="Hours/day"
                          className="flex-1 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all"
                          style={{ borderColor: '#e8e4da', background: 'white' }}
                          onFocus={(e) => e.target.style.borderColor = palette.fern}
                          onBlur={(e) => e.target.style.borderColor = '#e8e4da'}
                          min="0"
                          max="24"
                          step="0.1"
                        />
                        <button
                          type="button"
                          onClick={addAppliance}
                          className="px-4 py-3 text-white rounded-lg hover:shadow-md focus:outline-none focus:ring-2 transition-all duration-200 flex items-center"
                          style={{ background: palette.fern }}
                          onMouseEnter={(e) => e.currentTarget.style.background = palette.pine}
                          onMouseLeave={(e) => e.currentTarget.style.background = palette.fern}
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Appliances List */}
                  {formData.appliances.length > 0 && (
                    <div className="space-y-2">
                      {formData.appliances.map((appliance, index) => (
                        <div 
                          key={index} 
                          className="flex items-center justify-between bg-white p-4 border rounded-lg"
                          style={{ borderColor: '#e8e4da' }}
                        >
                          <div>
                            <span className="font-semibold" style={{ color: palette.forest }}>
                              {appliance.name}
                            </span>
                            <span className="ml-3 text-sm" style={{ color: palette.sage }}>
                              {appliance.units} units • {appliance.hoursPerDay}h/day
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeAppliance(index)}
                            className="p-2 hover:bg-red-50 rounded-lg transition-colors duration-200"
                            style={{ color: '#dc2626' }}
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Hourly Data */}
                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: palette.forest }}>
                    Hourly Consumption Pattern <span style={{ color: palette.sage }}>(Optional)</span>
                  </label>
                  <p className="text-sm mb-4" style={{ color: palette.sage }}>
                    Enter hourly consumption to get detailed insights about your usage patterns
                  </p>
                  <div className="rounded-xl p-5" style={{ background: palette.cream }}>
                    <div className="grid grid-cols-6 md:grid-cols-12 gap-3 max-h-60 overflow-y-auto">
                      {hourlyConsumption.map((hour, index) => (
                        <div key={index} className="text-center">
                          <label className="block text-xs font-medium mb-1" style={{ color: palette.sage }}>
                            {hour.hour}:00
                          </label>
                          <input
                            type="number"
                            value={hour.consumption}
                            onChange={(e) => handleHourlyChange(index, e.target.value)}
                            className="w-full px-2 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 transition-all"
                            style={{ borderColor: '#e8e4da', background: 'white' }}
                            onFocus={(e) => e.target.style.borderColor = palette.fern}
                            onBlur={(e) => e.target.style.borderColor = '#e8e4da'}
                            placeholder="0"
                            min="0"
                            step="0.1"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Submit Buttons */}
                <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setFormData({
                        type: 'electricity',
                        units: '',
                        amount: '',
                        billingPeriod: { start: '', end: '' },
                        appliances: [],
                        hourlyData: []
                      });
                      setHourlyConsumption(Array.from({ length: 24 }, (_, i) => ({ hour: i, consumption: '' })));
                      setError('');
                    }}
                    className="px-6 py-3 border rounded-lg font-medium hover:shadow-md focus:outline-none focus:ring-2 transition-all duration-200"
                    style={{ borderColor: '#e8e4da', color: palette.forest }}
                    onMouseEnter={(e) => e.currentTarget.style.background = palette.cream}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
                  >
                    Clear Form
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-6 py-3 text-white rounded-lg font-medium hover:shadow-md focus:outline-none focus:ring-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-all duration-200"
                    style={{ background: loading ? palette.sage : palette.fern }}
                    onMouseEnter={(e) => !loading && (e.currentTarget.style.background = palette.pine)}
                    onMouseLeave={(e) => !loading && (e.currentTarget.style.background = palette.fern)}
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Uploading...
                      </>
                    ) : (
                      <>
                        <Upload className="w-5 h-5 mr-2" />
                        Upload Bill
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Recent Bills */}
            <div className="bg-white rounded-xl shadow-sm border p-6" style={{ borderColor: '#e8e4da' }}>
              <h3 className="text-lg font-semibold mb-4" style={{ color: palette.deepForest }}>
                Recent Bills
              </h3>
              
              {bills.length === 0 ? (
                <p className="text-sm text-center py-8" style={{ color: palette.sage }}>
                  No bills uploaded yet
                </p>
              ) : (
                <div className="space-y-3">
                  {bills.map((bill, index) => (
                    <div 
                      key={index} 
                      className="border rounded-lg p-4 hover:shadow-md transition-all duration-200"
                      style={{ borderColor: '#e8e4da' }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-semibold capitalize" style={{ color: palette.forest }}>
                          {bill.type}
                        </span>
                        <span className="text-sm font-bold" style={{ color: palette.fern }}>
                          ${bill.amount}
                        </span>
                      </div>
                      <div className="text-xs space-y-1" style={{ color: palette.sage }}>
                        <p>{bill.units} units consumed</p>
                        <p>
                          {new Date(bill.billingPeriod.start).toLocaleDateString()} - 
                          {new Date(bill.billingPeriod.end).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="mt-2 text-xs" style={{ color: palette.sage }}>
                        {new Date(bill.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Tips */}
            <div className="rounded-xl p-6" style={{ background: palette.lightGreen }}>
              <h4 className="text-lg font-semibold mb-3" style={{ color: palette.forest }}>
                💡 Energy Saving Tips
              </h4>
              <ul className="text-sm space-y-2" style={{ color: palette.pine }}>
                <li>• Use LED bulbs to reduce electricity consumption</li>
                <li>• Unplug devices when not in use</li>
                <li>• Set thermostat to optimal temperatures</li>
                <li>• Use natural light during daytime</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadBill;