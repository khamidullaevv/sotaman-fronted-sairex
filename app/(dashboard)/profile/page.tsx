'use client';

import React from 'react';
import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function ProfilePage() {
  const { user, logout, isAuthenticated } = useAuth();
  const router = useRouter();

  React.useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  if (!user) {
    return null;
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="container-wide py-8">
        <div className="max-w-2xl">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">My Profile</h1>
            <p className="text-muted-foreground">Manage your account and preferences</p>
          </div>

          {/* Profile Card */}
          <div className="bg-card border border-border rounded-lg p-8 space-y-6 mb-8">
            <div>
              <h2 className="text-xl font-semibold mb-4">Account Information</h2>
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-muted-foreground">Name</label>
                  <p className="text-lg font-medium">{user.name}</p>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Email</label>
                  <p className="text-lg font-medium">{user.email}</p>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Account Type</label>
                  <p className="text-lg font-medium capitalize">{user.role}</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <button
                onClick={logout}
                className="px-4 py-2 bg-destructive text-destructive-foreground rounded-lg hover:bg-destructive/90 transition-colors font-medium"
              >
                Sign Out
              </button>
            </div>
          </div>

          {/* Navigation */}
          <div className="grid grid-cols-2 gap-4">
            <Link
              href="#"
              className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow group"
            >
              <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">
                Saved Properties
              </h3>
              <p className="text-sm text-muted-foreground">View your favorites</p>
            </Link>

            <Link
              href="#"
              className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow group"
            >
              <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">
                Viewing History
              </h3>
              <p className="text-sm text-muted-foreground">Properties you've viewed</p>
            </Link>

            <Link
              href="#"
              className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow group"
            >
              <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">
                My Requests
              </h3>
              <p className="text-sm text-muted-foreground">Viewing & inquiry requests</p>
            </Link>

            <Link
              href="#"
              className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow group"
            >
              <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">
                Preferences
              </h3>
              <p className="text-sm text-muted-foreground">Manage your settings</p>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
