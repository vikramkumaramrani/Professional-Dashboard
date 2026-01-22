
import React, { useRef } from 'react';
import { User, Lock, Mail, Camera, MapPin, Briefcase, Linkedin, Facebook, Github } from 'lucide-react';
import { useUser } from '../../context/UserContext';

const UserPagesView: React.FC = () => {
  const { user, updateProfilePic } = useUser();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCameraClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      updateProfilePic(imageUrl);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">User Profile</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">View and manage your account information.</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden transition-colors duration-300">
        {/* Banner with gradient */}
        <div className="h-48 bg-gradient-to-r from-[#1F3BB3] to-[#52CDFF] relative">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        </div>
        
        <div className="px-8 pb-10">
          <div className="relative -mt-16 mb-6 flex justify-center md:justify-start">
            <div className="relative group">
              <img 
                src={user.profilePic} 
                className="w-32 h-32 rounded-full border-4 border-white dark:border-slate-900 shadow-xl object-cover" 
                alt="User Profile" 
              />
              <button 
                onClick={handleCameraClick}
                className="absolute bottom-1 right-1 p-2 bg-[#1F3BB3] text-white rounded-full shadow-lg hover:bg-blue-700 transition-all hover:scale-110 border-2 border-white dark:border-slate-900"
                title="Change profile picture"
              >
                <Camera className="w-4 h-4" />
              </button>
              {/* Hidden file input */}
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*" 
                onChange={handleFileChange} 
              />
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3">
              <div className="space-y-1 text-center md:text-left">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{user.name}</h3>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-slate-500 dark:text-slate-400 text-sm">
                  <div className="flex items-center space-x-1">
                    <Briefcase className="w-4 h-4" />
                    <span>{user.role}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span>{user.location}</span>
                  </div>
                </div>
              </div>

              {/* Social Media Links Section */}
              <div className="flex items-center justify-center md:justify-start space-x-3 pt-1">
                <a 
                  href="https://www.linkedin.com/in/viku-developer-982301361/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-2 bg-slate-50 dark:bg-slate-800 text-[#0077B5] dark:text-[#0A66C2] rounded-lg hover:bg-[#0077B5] hover:text-white transition-all shadow-sm border border-slate-100 dark:border-slate-700"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a 
                  href="https://web.facebook.com/profile.php?id=61585579469272" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-2 bg-slate-50 dark:bg-slate-800 text-[#1877F2] rounded-lg hover:bg-[#1877F2] hover:text-white transition-all shadow-sm border border-slate-100 dark:border-slate-700"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a 
                  href="https://github.com/vikramkumaramrani" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-2 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg hover:bg-slate-900 hover:text-white dark:hover:bg-white dark:hover:text-slate-900 transition-all shadow-sm border border-slate-100 dark:border-slate-700"
                >
                  <Github className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="flex justify-center md:justify-end space-x-3">
              <button className="px-6 py-2 bg-[#1F3BB3] text-white rounded-xl font-bold text-sm hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20">
                Follow
              </button>
              <button className="px-6 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-bold text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                Message
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="space-y-6">
              <div className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase mb-4 tracking-wider">Quick Actions</p>
                <div className="space-y-4">
                  <button className="flex items-center space-x-3 w-full text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-[#1F3BB3] dark:hover:text-blue-400 transition-colors">
                    <User className="w-4 h-4" />
                    <span>Edit Personal Details</span>
                  </button>
                  <button className="flex items-center space-x-3 w-full text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-[#1F3BB3] dark:hover:text-blue-400 transition-colors">
                    <Lock className="w-4 h-4" />
                    <span>Change Password</span>
                  </button>
                  <button className="flex items-center space-x-3 w-full text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-[#1F3BB3] dark:hover:text-blue-400 transition-colors">
                    <Mail className="w-4 h-4" />
                    <span>Notification Settings</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="md:col-span-2 space-y-8">
              <div>
                <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase mb-4 tracking-wider">About Me</p>
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 transition-colors duration-300">
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {user.bio}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 bg-blue-50/50 dark:bg-blue-900/10 rounded-2xl border border-blue-100/50 dark:border-blue-900/30 transition-colors">
                  <p className="text-2xl font-bold text-[#1F3BB3] dark:text-blue-400">1.2k</p>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Connections</p>
                </div>
                <div className="p-6 bg-emerald-50/50 dark:bg-emerald-900/10 rounded-2xl border border-emerald-100/50 dark:border-emerald-900/30 transition-colors">
                  <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">84</p>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Projects Finished</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserPagesView;