import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/lib/utils';
import { 
  Building2, 
  Users, 
  CreditCard, 
  Settings, 
  Mail, 
  Phone, 
  MapPin, 
  Globe, 
  FileText,
  Edit2,
  Save,
  X,
  CheckCircle2,
  Crown,
  Calendar,
  TrendingUp,
  Package,
  UserPlus,
  Shield,
  Bell
} from 'lucide-react';
import { toast } from 'sonner';

interface TabProps {
  label: string;
  icon: React.ElementType;
  isActive: boolean;
  onClick: () => void;
}

function Tab({ label, icon: Icon, isActive, onClick }: TabProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all",
        isActive 
          ? "bg-primary-600 text-white shadow-lg shadow-primary-500/25" 
          : "text-muted-foreground hover:bg-muted hover:text-foreground"
      )}
    >
      <Icon className="w-4 h-4" />
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}

function CompanyInfoTab() {
  const { company, updateCompany } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: company?.name || '',
    address: company?.address || '',
    phone: company?.phone || '',
    email: company?.email || '',
    website: company?.website || '',
    taxNumber: company?.taxNumber || '',
    industry: company?.industry || '',
  });

  const handleSave = () => {
    updateCompany(formData);
    setIsEditing(false);
    toast.success('Company information updated');
  };

  const industries = [
    'Technology',
    'Manufacturing',
    'Retail',
    'Healthcare',
    'Finance',
    'Education',
    'Other',
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Company Information</h3>
          <p className="text-sm text-muted-foreground">Manage your company details</p>
        </div>
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-50 dark:bg-primary-900/20 text-primary-600 hover:bg-primary-100 transition-colors"
          >
            <Edit2 className="w-4 h-4" />
            Edit
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={() => setIsEditing(false)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors"
            >
              <X className="w-4 h-4" />
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-600 text-white hover:bg-primary-700 transition-colors"
            >
              <Save className="w-4 h-4" />
              Save
            </button>
          </div>
        )}
      </div>

      {/* Form */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-foreground mb-1.5">Company Name</label>
          <div className="relative">
            <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              disabled={!isEditing}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-border bg-card text-foreground disabled:bg-muted/50 disabled:cursor-not-allowed"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">Industry</label>
          <select
            value={formData.industry}
            onChange={(e) => setFormData(prev => ({ ...prev, industry: e.target.value }))}
            disabled={!isEditing}
            className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground disabled:bg-muted/50 disabled:cursor-not-allowed"
          >
            <option value="">Select Industry</option>
            {industries.map(ind => (
              <option key={ind} value={ind}>{ind}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">Tax Number</label>
          <div className="relative">
            <FileText className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              value={formData.taxNumber}
              onChange={(e) => setFormData(prev => ({ ...prev, taxNumber: e.target.value }))}
              disabled={!isEditing}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-border bg-card text-foreground disabled:bg-muted/50 disabled:cursor-not-allowed"
            />
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-foreground mb-1.5">Address</label>
          <div className="relative">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              value={formData.address}
              onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
              disabled={!isEditing}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-border bg-card text-foreground disabled:bg-muted/50 disabled:cursor-not-allowed"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">Email</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              disabled={!isEditing}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-border bg-card text-foreground disabled:bg-muted/50 disabled:cursor-not-allowed"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">Phone</label>
          <div className="relative">
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
              disabled={!isEditing}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-border bg-card text-foreground disabled:bg-muted/50 disabled:cursor-not-allowed"
            />
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-foreground mb-1.5">Website</label>
          <div className="relative">
            <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="url"
              value={formData.website}
              onChange={(e) => setFormData(prev => ({ ...prev, website: e.target.value }))}
              disabled={!isEditing}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-border bg-card text-foreground disabled:bg-muted/50 disabled:cursor-not-allowed"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function SubscriptionTab() {
  const { company } = useAuth();
  
  const plans = [
    { id: 'free', name: 'Free', price: 0, features: ['Up to 100 products', 'Basic analytics', '1 user'] },
    { id: 'basic', name: 'Basic', price: 29, features: ['Up to 1,000 products', 'Advanced analytics', '5 users', 'Priority support'] },
    { id: 'pro', name: 'Pro', price: 99, features: ['Unlimited products', 'Full analytics', 'Unlimited users', '24/7 support', 'API access'] },
    { id: 'enterprise', name: 'Enterprise', price: null, features: ['Everything in Pro', 'Custom integrations', 'Dedicated account manager', 'SLA guarantee'] },
  ];

  const currentPlan = plans.find(p => p.id === company?.subscriptionPlan) || plans[0];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground">Subscription</h3>
        <p className="text-sm text-muted-foreground">Manage your plan and billing</p>
      </div>

      {/* Current Plan */}
      <div className="p-6 rounded-2xl bg-gradient-to-br from-primary-600 to-primary-700 text-white">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
            <Crown className="w-6 h-6" />
          </div>
          <div>
            <p className="text-white/70 text-sm">Current Plan</p>
            <p className="text-2xl font-bold">{currentPlan.name}</p>
          </div>
        </div>
        <div className="flex items-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-white/70" />
            <span>Renews on {company?.subscriptionExpiry || 'N/A'}</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-green-400" />
            <span>Active</span>
          </div>
        </div>
      </div>

      {/* Plans */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {plans.map((plan) => (
          <div 
            key={plan.id}
            className={cn(
              "p-5 rounded-2xl border transition-all",
              plan.id === company?.subscriptionPlan
                ? "border-primary-500 bg-primary-50 dark:bg-primary-900/10"
                : "border-border bg-card hover:border-primary-300"
            )}
          >
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-foreground">{plan.name}</h4>
              {plan.id === company?.subscriptionPlan && (
                <span className="px-2 py-1 rounded-full bg-primary-100 dark:bg-primary-800 text-primary-700 dark:text-primary-300 text-xs font-medium">
                  Current
                </span>
              )}
            </div>
            <p className="text-2xl font-bold text-foreground mb-4">
              {plan.price === null ? 'Custom' : `$${plan.price}`}
              {plan.price !== null && <span className="text-sm font-normal text-muted-foreground">/mo</span>}
            </p>
            <ul className="space-y-2">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
            {plan.id !== company?.subscriptionPlan && (
              <button className="w-full mt-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors text-sm font-medium">
                {plan.price === null ? 'Contact Sales' : 'Upgrade'}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function UsersTab() {
  const { user } = useAuth();
  
  const users = [
    { id: '1', name: `${user?.firstName} ${user?.lastName}`, email: user?.email, role: 'Owner', status: 'Active', avatar: user?.firstName?.[0] },
    { id: '2', name: 'Jane Smith', email: 'jane@company.com', role: 'Admin', status: 'Active', avatar: 'J' },
    { id: '3', name: 'Mike Johnson', email: 'mike@company.com', role: 'User', status: 'Pending', avatar: 'M' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Team Members</h3>
          <p className="text-sm text-muted-foreground">Manage users and permissions</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-600 text-white hover:bg-primary-700 transition-colors">
          <UserPlus className="w-4 h-4" />
          Invite User
        </button>
      </div>

      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">User</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase hidden sm:table-cell">Role</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">Status</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {users.map((u) => (
              <tr key={u.id} className="hover:bg-muted/30">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 font-semibold">
                      {u.avatar}
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{u.name}</p>
                      <p className="text-sm text-muted-foreground">{u.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 hidden sm:table-cell">
                  <span className={cn(
                    "px-2 py-1 rounded-full text-xs font-medium",
                    u.role === 'Owner' && "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
                    u.role === 'Admin' && "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
                    u.role === 'User' && "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400"
                  )}>
                    {u.role}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className={cn(
                    "px-2 py-1 rounded-full text-xs font-medium",
                    u.status === 'Active' && "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
                    u.status === 'Pending' && "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                  )}>
                    {u.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button className="p-2 rounded-lg hover:bg-muted transition-colors">
                    <Settings className="w-4 h-4 text-muted-foreground" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SecurityTab() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground">Security</h3>
        <p className="text-sm text-muted-foreground">Manage your account security</p>
      </div>

      <div className="space-y-4">
        <div className="p-5 rounded-2xl border border-border bg-card">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center">
                <Shield className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Two-Factor Authentication</h4>
                <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
              </div>
            </div>
            <button className="px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors text-sm font-medium">
              Enable
            </button>
          </div>
        </div>

        <div className="p-5 rounded-2xl border border-border bg-card">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center">
                <Bell className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Login Notifications</h4>
                <p className="text-sm text-muted-foreground">Get notified of new logins</p>
              </div>
            </div>
            <button className="relative w-12 h-6 rounded-full bg-primary-600 transition-colors">
              <div className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white" />
            </button>
          </div>
        </div>

        <div className="p-5 rounded-2xl border border-border bg-card">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Active Sessions</h4>
                <p className="text-sm text-muted-foreground">Manage your active devices</p>
              </div>
            </div>
            <button className="px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors text-sm font-medium">
              View All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CompanyAdmin() {
  const { company, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('company');

  const tabs = [
    { id: 'company', label: 'Company Info', icon: Building2 },
    { id: 'subscription', label: 'Subscription', icon: CreditCard },
    { id: 'users', label: 'Team Members', icon: Users },
    { id: 'security', label: 'Security', icon: Shield },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Company Admin</h1>
          <p className="text-muted-foreground mt-1">Manage your company settings and team</p>
        </div>
        <button
          onClick={logout}
          className="px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors text-sm font-medium"
        >
          Logout
        </button>
      </div>

      {/* Company Card */}
      <div className="p-6 rounded-2xl bg-gradient-to-br from-primary-600 to-primary-700 text-white">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">
            <Building2 className="w-8 h-8" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold">{company?.name}</h2>
            <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-white/80">
              <span className="flex items-center gap-1">
                <Mail className="w-4 h-4" />
                {company?.email || 'No email'}
              </span>
              <span className="flex items-center gap-1">
                <Phone className="w-4 h-4" />
                {company?.phone || 'No phone'}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {company?.address || 'No address'}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-white/20 text-sm font-medium capitalize">
              {company?.subscriptionPlan} Plan
            </span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Products', value: '2,847', icon: Package, change: '+12%' },
          { label: 'Team Members', value: '12', icon: Users, change: '+2' },
          { label: 'Storage Used', value: '68%', icon: TrendingUp },
          { label: 'API Calls', value: '45.2K', icon: CreditCard, change: 'Today' },
        ].map((stat) => (
          <div key={stat.label} className="p-4 rounded-xl bg-card border border-border">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-lg bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center">
                <stat.icon className="w-4 h-4 text-primary-600" />
              </div>
              {stat.change && (
                <span className="text-xs text-green-600 font-medium">{stat.change}</span>
              )}
            </div>
            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 pb-2 border-b border-border">
        {tabs.map((tab) => (
          <Tab
            key={tab.id}
            label={tab.label}
            icon={tab.icon}
            isActive={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
          />
        ))}
      </div>

      {/* Tab Content */}
      <div className="animate-fade-in">
        {activeTab === 'company' && <CompanyInfoTab />}
        {activeTab === 'subscription' && <SubscriptionTab />}
        {activeTab === 'users' && <UsersTab />}
        {activeTab === 'security' && <SecurityTab />}
      </div>
    </div>
  );
}
