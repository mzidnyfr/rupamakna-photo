import React from 'react';
import { UserPlus, CheckCircle, Image as ImageIcon, MessageSquare } from 'lucide-react';

const RecentActivity = () => {
  const activities = [
    { 
      id: 1, 
      type: 'booking', 
      user: 'Sarah Jenkins', 
      action: 'melakukan booking baru', 
      time: '2 menit yang lalu',
      icon: UserPlus,
      color: 'text-blue-600 bg-blue-50'
    },
    { 
      id: 2, 
      type: 'selection', 
      user: 'Arya & Siti', 
      action: 'menyelesaikan pemilihan 30 foto', 
      time: '45 menit yang lalu',
      icon: ImageIcon,
      color: 'text-purple-600 bg-purple-50'
    },
    { 
      id: 3, 
      type: 'payment', 
      user: 'Michael Chen', 
      action: 'mengunggah bukti transfer DP', 
      time: '2 jam yang lalu',
      icon: CheckCircle,
      color: 'text-green-600 bg-green-50'
    },
    { 
      id: 4, 
      type: 'whatsapp', 
      user: 'Sistem', 
      action: 'mengirim invoice otomatis ke Emma Wilson', 
      time: '3 jam yang lalu',
      icon: MessageSquare,
      color: 'text-amber-600 bg-amber-50'
    },
  ];

  return (
    <div className="space-y-6">
      {activities.map((activity) => (
        <div key={activity.id} className="flex gap-4 relative">
          <div className={`h-10 w-10 rounded-full flex items-center justify-center shrink-0 ${activity.color}`}>
            <activity.icon className="h-5 w-5" />
          </div>
          <div className="flex-1 pb-6 border-b border-gray-100 last:border-0">
            <p className="text-sm text-gray-900">
              <span className="font-bold">{activity.user}</span> {activity.action}
            </p>
            <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RecentActivity;