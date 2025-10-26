import React, { useState, useEffect, useRef } from "react"; // 💡 Import useRef
import {
  H1,
  Box,
  Text,
  Button,
  Input,
  Label,
  Loader,
} from "@adminjs/design-system";
import { useRecords } from "adminjs";

const SettingsPage = ({ currentAdmin }) => {
  // 💡 1. Create a ref to track mount status
  const mountedRef = useRef(true);

  const { records, loading: loadingRecords } = useRecords("Settings");

  const [settingsData, setSettingsData] = useState([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (records) {
      setSettingsData(
        records.map((record) => ({
          id: record.id,
          key: record.params.key,
          value: record.params.value,
        }))
      );
    }
    
    // 💡 2. Cleanup Function: Set the ref to false when the component unmounts
    return () => {
      mountedRef.current = false;
    };
  }, [records]);

  const handleChange = (index, value) => {
    const updated = [...settingsData];
    updated[index].value = value;
    setSettingsData(updated);
  };

  const handleSaveAll = async () => {
    setSaving(true);
    setError("");

    try {
      const response = await fetch("/admin/settings/update-all", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settingsData),
      });

      if (!response.ok) throw new Error("Failed to save settings");
      const result = await response.json();

      if (result.success) {
        alert("Settings updated successfully!");
      } else {
        throw new Error(result.error || "Error saving settings");
      }
    } catch (err) {
      console.error("Error saving settings:", err);
      // 💡 3. Check the ref before setting error state
      if (mountedRef.current) { 
        setError("Error saving settings. Check console for details.");
        alert("Error saving settings.");
      }
    } finally {
      // 💡 4. Check the ref before finalizing saving state
      if (mountedRef.current) { 
        setSaving(false);
      }
    }
  };

  if (loadingRecords) {
    return (
      <Box p="xl" textAlign="center">
        <Loader />
        <Text>Loading settings...</Text>
      </Box>
    );
  }

  return (
    <Box p="xl">
      <H1>Application Settings</H1>
      <Text mb="lg">
        View and update configuration key-value pairs for the system.
      </Text>

      {error && (
        <Box variant="danger" p="lg" mb="lg">
          <Text color="white">{error}</Text>
        </Box>
      )}

      {settingsData.length > 0 ? (
        settingsData.map((setting, index) => (
          <Box
            key={setting.id}
            variant="white"
            p="lg"
            mb="md"
            boxShadow="card"
            borderRadius="lg"
          >
            <Label htmlFor={setting.key} style={{ fontWeight: "bold" }}>
              {setting.key}
            </Label>
            <Input
              id={setting.key}
              value={setting.value}
              onChange={(e) => handleChange(index, e.target.value)}
              width="100%"
            />
          </Box>
        ))
      ) : (
        <Text>No settings found. Create some in the 'Settings' resource table.</Text>
      )}

      {settingsData.length > 0 && (
        <Button
          variant="primary"
          onClick={handleSaveAll}
          disabled={saving}
          mt="lg"
        >
          {saving ? "Saving..." : "Save All Settings"}
        </Button>
      )}
    </Box>
  );
};

export default SettingsPage;