import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../config/supabaseClient';
import { useAuth } from '../context/AuthContext';

export default function useHealthData() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Helper to run query with loading and error states
  const runQuery = useCallback(async (queryPromise) => {
    setLoading(true);
    setError(null);
    try {
      const { data, error: queryError } = await queryPromise;
      if (queryError) throw queryError;
      return data;
    } catch (err) {
      setError(err.message);
      console.error('Supabase Query Error:', err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // 1. Fetch latest record from any table
  const fetchLatestRecord = useCallback(async (table) => {
    if (!user) return null;
    return runQuery(
      supabase
        .from(table)
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle()
    );
  }, [user, runQuery]);

  // 2. Fetch all records from any table for historical trend
  const fetchHistoricalRecords = useCallback(async (table, limit = 50) => {
    if (!user) return [];
    const data = await runQuery(
      supabase
        .from(table)
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: true })
        .limit(limit)
    );
    return data || [];
  }, [user, runQuery]);

  // 3. Insert Emergency Alert
  const triggerEmergencyAlert = useCallback(async (alertData) => {
    if (!user) return { success: false, error: 'User not authenticated' };
    setLoading(true);
    try {
      const { data, error: insertError } = await supabase
        .from('emergency_alerts')
        .insert([
          {
            user_id: user.id,
            latitude: alertData.latitude || 0,
            longitude: alertData.longitude || 0,
            status: 'Pending',
            ...alertData
          }
        ])
        .select();

      if (insertError) throw insertError;
      return { success: true, data };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, [user]);

  // 4. Fetch notifications
  const fetchNotifications = useCallback(async () => {
    if (!user) return [];
    const data = await runQuery(
      supabase
        .from('notifications')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
    );
    return data || [];
  }, [user, runQuery]);

  // 5. Fetch connected devices
  const fetchConnectedDevices = useCallback(async () => {
    if (!user) return [];
    const data = await runQuery(
      supabase
        .from('devices')
        .select('*')
        .eq('user_id', user.id)
    );
    return data || [];
  }, [user, runQuery]);

  // 6. Fetch Doctor Dashboard Data
  const fetchDoctors = useCallback(async () => {
    const data = await runQuery(
      supabase
        .from('doctors')
        .select('*')
    );
    return data || [];
  }, [runQuery]);

  const fetchAppointments = useCallback(async () => {
    if (!user) return [];
    const data = await runQuery(
      supabase
        .from('appointments')
        .select(`
          *,
          doctors (
            name,
            specialty
          )
        `)
        .eq('user_id', user.id)
        .order('appointment_time', { ascending: true })
    );
    return data || [];
  }, [user, runQuery]);

  return {
    loading,
    error,
    fetchLatestRecord,
    fetchHistoricalRecords,
    triggerEmergencyAlert,
    fetchNotifications,
    fetchConnectedDevices,
    fetchDoctors,
    fetchAppointments
  };
}
