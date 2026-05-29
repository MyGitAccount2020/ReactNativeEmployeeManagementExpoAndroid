import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/MaterialIcons';

const colors = {
  primary: '#2c3e50',
  secondary: '#3498db',
  danger: '#e74c3c',
  white: '#ffffff',
  gray: '#95a5a6',
  lightGray: '#f5f5f5',
  border: '#dddddd',
};

const AddEditEmployeeScreen = ({ navigation, route }) => {
  const { employee, isEdit } = route.params || {};
  
  const [formData, setFormData] = useState({
    name: employee?.name || '',
    position: employee?.position || '',
    department: employee?.department || '',
    salary: employee?.salary ? String(employee.salary) : '',
    email: employee?.email || '',
    phone: employee?.phone || '',
  });

  const handleSubmit = async () => {
    if (!formData.name.trim()) {
      Alert.alert('Error', 'Please enter employee name');
      return;
    }
    if (!formData.position.trim()) {
      Alert.alert('Error', 'Please enter position');
      return;
    }
    if (!formData.department.trim()) {
      Alert.alert('Error', 'Please enter department');
      return;
    }

    try {
      const storedEmployees = await AsyncStorage.getItem('employees');
      let employees = storedEmployees ? JSON.parse(storedEmployees) : [];

      if (isEdit && employee) {
        const index = employees.findIndex(emp => emp.id === employee.id);
        if (index !== -1) {
          employees[index] = { 
            ...employee, 
            name: formData.name,
            position: formData.position,
            department: formData.department,
            salary: formData.salary,
            email: formData.email,
            phone: formData.phone,
          };
        }
        Alert.alert('Success', 'Employee updated successfully');
      } else {
        const newEmployee = {
          id: Date.now().toString(),
          name: formData.name,
          position: formData.position,
          department: formData.department,
          salary: formData.salary,
          email: formData.email,
          phone: formData.phone,
        };
        employees.push(newEmployee);
        Alert.alert('Success', 'Employee added successfully');
      }

      await AsyncStorage.setItem('employees', JSON.stringify(employees));
      navigation.goBack();
    } catch (error) {
      console.error('Save error:', error);
      Alert.alert('Error', 'Failed to save employee');
    }
  };

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backIcon}>
          <Icon name="arrow-back" size={24} color={colors.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {isEdit ? 'Edit Employee' : 'Add Employee'}
        </Text>
      </View>

      <View style={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Full Name *</Text>
          <TextInput
            style={styles.input}
            value={formData.name}
            onChangeText={(text) => setFormData({ ...formData, name: text })}
            placeholder="Enter full name"
            placeholderTextColor={colors.gray}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Position *</Text>
          <TextInput
            style={styles.input}
            value={formData.position}
            onChangeText={(text) => setFormData({ ...formData, position: text })}
            placeholder="Enter position"
            placeholderTextColor={colors.gray}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Department *</Text>
          <TextInput
            style={styles.input}
            value={formData.department}
            onChangeText={(text) => setFormData({ ...formData, department: text })}
            placeholder="Enter department"
            placeholderTextColor={colors.gray}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Salary</Text>
          <TextInput
            style={styles.input}
            value={formData.salary}
            onChangeText={(text) => setFormData({ ...formData, salary: text })}
            placeholder="Enter salary"
            placeholderTextColor={colors.gray}
            keyboardType="numeric"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            value={formData.email}
            onChangeText={(text) => setFormData({ ...formData, email: text })}
            placeholder="Enter email"
            placeholderTextColor={colors.gray}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Phone</Text>
          <TextInput
            style={styles.input}
            value={formData.phone}
            onChangeText={(text) => setFormData({ ...formData, phone: text })}
            placeholder="Enter phone number"
            placeholderTextColor={colors.gray}
            keyboardType="phone-pad"
          />
        </View>

        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>
            {isEdit ? 'Update Employee' : 'Add Employee'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lightGray,
  },
  header: {
    backgroundColor: colors.primary,
    paddingTop: 20,
    paddingBottom: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backIcon: {
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.white,
  },
  form: {
    padding: 16,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.primary,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    backgroundColor: colors.white,
    height: 44,
  },
  submitButton: {
    backgroundColor: colors.secondary,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 32,
    height: 50,
    justifyContent: 'center',
  },
  submitButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
});

export default AddEditEmployeeScreen;