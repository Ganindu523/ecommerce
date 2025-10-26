import React, { useEffect, useState } from "react";
import { H1, H2, Box, Text, Card } from "@adminjs/design-system";
import { ApiClient } from "adminjs";

const api = new ApiClient(); 

const Dashboard = ({ currentAdmin }) => {
  const [stats, setStats] = useState({ users: 0, products: 0, orders: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); // 💡 NEW: State to hold API error

  useEffect(() => {
    // If the AdminJS context isn't fully loaded, wait.
    if (!currentAdmin) return; 

    const fetchStats = async () => {
      try {
        // The frontend call path is correct if the backend is mounted at /api/dashboard
        const res = await api.callApi({ method: "GET", path: "/admin/api/dashboard" });
        setStats(res.data);
      } catch (err) {
        console.error("Failed to fetch dashboard stats:", err);
        // 💡 FIX: Capture error message and set dummy data for display
        setError(err.message || "API call failed. Check Node.js console."); 
        setStats({ users: 'N/A', products: 'N/A', orders: 'N/A' }); 
      } finally {
        // This is the critical line that MUST execute to render the view
        setLoading(false);
      }
    };

    if (currentAdmin.role === "admin") {
        fetchStats();
    } else {
        // Non-admin users don't need to fetch stats, so we immediately stop loading.
        setLoading(false);
    }
    
  }, [currentAdmin]);

  // --- Rendering based on state ---

  if (loading) {
    return (
      <Box p="xl">
        <Text>Loading dashboard...</Text>
      </Box>
    );
  }

  // --- Admin Dashboard ---
  if (currentAdmin?.role === "admin") {
    return (
      <Box p="xl">
        {/* V3 Confirmed loaded */}
        <H1>Admin Dashboard (V3 Fix Applied) 🚀</H1>
        <Text>Welcome back, {currentAdmin.email} 👋</Text>
        
        {/* 💡 NEW: Display Error Message if the API failed */}
        {error && (
            <Box variant="danger" p="md" mb="lg" bg="red-100" style={{ border: '1px solid #e53e3e', borderRadius: '4px' }}>
                <Text color="red-700" fontWeight="bold">Error loading stats:</Text>
                <Text color="red-700" fontSize="sm">{error}</Text>
                <Text color="red-700" fontSize="sm">The backend API call failed. Please check your Node.js server console for the precise crash/error log (e.g., missing model).</Text>
            </Box>
        )}

        <Box display="flex" mt="xl" gap="lg">
          <Card p="xl" style={{ flex: 1 }}>
            <H2>Total Users</H2>
            <Text fontSize="xl" fontWeight="bold">{stats.users}</Text>
          </Card>
          <Card p="xl" style={{ flex: 1 }}>
            <H2>Total Products</H2>
            <Text fontSize="xl" fontWeight="bold">{stats.products}</Text>
          </Card>
          <Card p="xl" style={{ flex: 1 }}>
            <H2>Total Orders</H2>
            <Text fontSize="xl" fontWeight="bold">{stats.orders}</Text>
          </Card>
        </Box>
      </Box>
    );
  }

  // --- Regular User Dashboard ---
  return (
    <Box p="xl">
      <H1>My Dashboard</H1>
      <Text>Welcome, {currentAdmin?.email} 👋</Text>
      <Box variant="grey" p="xl" mt="xl">
        <H2>Your Recent Orders</H2>
        <Text>Here you can view your recent orders and personal info.</Text>
      </Box>
    </Box>
  );
};

export default Dashboard;
