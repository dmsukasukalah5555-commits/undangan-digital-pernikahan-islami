import { useState, useEffect, useCallback, useRef } from 'react';
import { InvitationRecord, fetchUserInvitations, createInvitation, updateInvitation, deleteInvitation, duplicateInvitation } from '../services/invitationService';
import { InvitationData } from '../types';
import { defaultInvitationData } from '../data/defaultData';
import { useAuth } from '../auth/AuthContext';

export function useInvitations() {
  const { user } = useAuth();
  const [invitations, setInvitations] = useState<InvitationRecord[]>([]);
  const [activeInvitation, setActiveInvitation] = useState<InvitationRecord | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [saveStatus, setSaveStatus] = useState<'Saved' | 'Saving...' | 'Unsaved'>('Saved');

  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  const loadInvitations = useCallback(async () => {
    if (!user) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const list = await fetchUserInvitations(user.id);
      setInvitations(list);
      if (list.length > 0 && !activeInvitation) {
        setActiveInvitation(list[0]);
      }
    } catch (err) {
      console.error('Failed to load invitations:', err);
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    loadInvitations();
  }, [loadInvitations]);

  // Handle auto-save with 2-second debounce when activeInvitation data changes
  const updateActiveData = useCallback((newData: InvitationData) => {
    if (!activeInvitation) return;

    setActiveInvitation(prev => prev ? { ...prev, json_data: newData, updated_at: new Date().toISOString() } : null);
    setSaveStatus('Saving...');

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = setTimeout(async () => {
      try {
        await updateInvitation(activeInvitation.id, { json_data: newData });
        setSaveStatus('Saved');
        // Update list as well
        setInvitations(prev => prev.map(inv => inv.id === activeInvitation.id ? { ...inv, json_data: newData, updated_at: new Date().toISOString() } : inv));
      } catch (err) {
        console.error('Auto-save failed:', err);
        setSaveStatus('Unsaved');
      }
    }, 2000);
  }, [activeInvitation?.id]);

  const createNew = async (title = 'Undangan Pernikahan Baru') => {
    if (!user) return null;
    setSaveStatus('Saving...');
    const newRec = await createInvitation(user.id, title, defaultInvitationData);
    if (newRec) {
      setInvitations(prev => [newRec, ...prev]);
      setActiveInvitation(newRec);
      setSaveStatus('Saved');
    }
    return newRec;
  };

  const duplicate = async (id: string) => {
    if (!user) return null;
    setSaveStatus('Saving...');
    const dup = await duplicateInvitation(id, user.id);
    if (dup) {
      setInvitations(prev => [dup, ...prev]);
      setActiveInvitation(dup);
      setSaveStatus('Saved');
    }
    return dup;
  };

  const setStatus = async (id: string, status: 'active' | 'archived' | 'trash') => {
    setSaveStatus('Saving...');
    const success = await updateInvitation(id, { status });
    if (success) {
      setInvitations(prev => prev.map(inv => inv.id === id ? { ...inv, status } : inv));
      setSaveStatus('Saved');
    }
  };

  const remove = async (id: string) => {
    setSaveStatus('Saving...');
    const success = await deleteInvitation(id);
    if (success) {
      setInvitations(prev => prev.filter(inv => inv.id !== id));
      if (activeInvitation?.id === id) {
        const remaining = invitations.filter(inv => inv.id !== id);
        setActiveInvitation(remaining[0] || null);
      }
      setSaveStatus('Saved');
    }
  };

  return {
    invitations,
    activeInvitation,
    setActiveInvitation,
    loading,
    saveStatus,
    updateActiveData,
    createNew,
    duplicate,
    setStatus,
    remove,
    reload: loadInvitations,
  };
}
