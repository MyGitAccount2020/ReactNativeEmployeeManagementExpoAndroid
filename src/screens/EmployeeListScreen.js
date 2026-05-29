import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  RefreshControl,
  TextInput
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/MaterialIcons';

// Define colors directly in the file to avoid import issues
const colors = {
  primary: '#2c3e50',
  secondary: '#3498db',
  danger: '#e74c3c',
  success: '#2ecc71',
  warning: '#f39c12',
  info: '#3498db',
  light: '#ecf0f1',
  dark: '#2c3e50',
  white: '#ffffff',
  black: '#000000',
  gray: '#95a5a6',
  lightGray: '#f5f5f5',
  border: '#dddddd',
  background: '#f8f9fa',
};

const EmployeeListScreen = ({ navigation }) => {
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    loadEmployees();
  }, []);

  useEffect(() => {
    filterEmployees();
  }, [searchText, employees]);

  const loadEmployees = async () => {
    try {
      const storedEmployees = await AsyncStorage.getItem('employees');
      if (storedEmployees) {
        const parsed = JSON.parse(storedEmployees);
        setEmployees(parsed);
        setFilteredEmployees(parsed);
      } else {
        const sampleData = [
          { id: '1', name: 'John Doe', position: 'Software Engineer', department: 'IT', salary: '75000', email: 'john@company.com', phone: '1234567890' },
          { id: '2', name: 'Jane Smith', position: 'HR Manager', department: 'HR', salary: '65000', email: 'jane@company.com', phone: '1234567891' },
          { id: '3', name: 'Bob Johnson', position: 'Sales Lead', department: 'Sales', salary: '70000', email: 'bob@company.com', phone: '1234567892' },
        ];
        setEmployees(sampleData);
        setFilteredEmployees(sampleData);
        await AsyncStorage.setItem('employees', JSON.stringify(sampleData));
      }
    } catch (error) {
      console.error('Error loading employees:', error);
    }
    setRefreshing(false);
  };

  const filterEmployees = () => {
    if (searchText.trim() === '') {
      setFilteredEmployees(employees);
    } else {
      const filtered = employees.filter(emp =>
        emp.name.toLowerCase().includes(searchText.toLowerCase()) ||
        emp.position.toLowerCase().includes(searchText.toLowerCase()) ||
        emp.department.toLowerCase().includes(searchText.toLowerCase())
      );
      setFilteredEmployees(filtered);
    }
  };

  const handleDelete = (id) => {
    Alert.alert(
      'Delete Employee',
      'Are you sure you want to delete this employee?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            const filtered = employees.filter(emp => emp.id !== id);
            setEmployees(filtered);
            await AsyncStorage.setItem('employees', JSON.stringify(filtered));
            Alert.alert('Success', 'Employee deleted successfully');
          }
        }
      ]
    );
  };

  const handleRefresh = () => {
    setRefreshing(true);
    loadEmployees();
  };

  const renderEmployee = ({ item }) => (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => navigation.navigate('EmployeeDetail', { employee: item })}
      activeOpacity={0.7}
    >
      <View style={styles.cardHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{item.name.charAt(0)}</Text>
        </View>
        <View style={styles.cardInfo}>
          <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
          <Text style={styles.position} numberOfLines={1}>{item.position}</Text>
          <Text style={styles.department} numberOfLines={1}>{item.department}</Text>
        </View>
        <View style={styles.actions}>
          <TouchableOpacity 
            onPress={() => navigation.navigate('AddEditEmployee', { employee: item, isEdit: true })}
            style={styles.editButton}
            activeOpacity={0.7}
          >
            <Icon name="edit" size={20} color={colors.white} />
          </TouchableOpacity>
          <TouchableOpacity 
            onPress={() => handleDelete(item.id)}
            style={styles.deleteButton}
            activeOpacity={0.7}
          >
            <Icon name="delete" size={20} color={colors.white} />
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.cardFooter}>
        <View style={styles.footerItem}>
          <Icon name="attach-money" size={16} color={colors.gray} />
          <Text style={styles.footerText}>${item.salary}</Text>
        </View>
        <View style={styles.footerItem}>
          <Icon name="email" size={16} color={colors.gray} />
          <Text style={styles.footerText} numberOfLines={1}>{item.email}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Employee Management</Text>
        <Text style={styles.headerSubtitle}>Total: {employees.length} Employees</Text>
      </View>

      <View style={styles.searchContainer}>
        <Icon name="search" size={20} color={colors.gray} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search by name, position or department..."
          placeholderTextColor={colors.gray}
          value={searchText}
          onChangeText={setSearchText}
        />
        {searchText.length > 0 && (
          <TouchableOpacity onPress={() => setSearchText('')} style={styles.clearButton}>
            <Icon name="close" size={20} color={colors.gray} />
          </TouchableOpacity>
        )}
      </View>

      <TouchableOpacity 
        style={styles.addButton}
        onPress={() => navigation.navigate('AddEditEmployee', { isEdit: false })}
        activeOpacity={0.8}
      >
        <Icon name="add" size={20} color={colors.white} />
        <Text style={styles.addButtonText}>Add New Employee</Text>
      </TouchableOpacity>

      <FlatList
        data={filteredEmployees}
        renderItem={renderEmployee}
        keyExtractor={item => item.id}
        refreshControl={
          <RefreshControl 
            refreshing={refreshing} 
            onRefresh={handleRefresh}
            colors={[colors.primary]}
          />
        }
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Icon name="people-outline" size={60} color={colors.gray} />
            <Text style={styles.emptyText}>No employees found</Text>
            <TouchableOpacity 
              style={styles.emptyButton}
              onPress={() => navigation.navigate('AddEditEmployee', { isEdit: false })}
              activeOpacity={0.8}
            >
              <Text style={styles.emptyButtonText}>Add your first employee</Text>
            </TouchableOpacity>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.primary,
    paddingTop: 20,
    paddingBottom: 16,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.white,
  },
  headerSubtitle: {
    fontSize: 12,
    color: colors.light,
    marginTop: 4,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    height: 44,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    marginLeft: 8,
    padding: 0,
    height: 44,
  },
  clearButton: {
    padding: 4,
  },
  addButton: {
    flexDirection: 'row',
    backgroundColor: colors.secondary,
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 12,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
  },
  addButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    elevation: 2,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  avatarText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  cardInfo: {
    flex: 1,
  },
  name: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.dark,
  },
  position: {
    fontSize: 12,
    color: colors.gray,
    marginTop: 2,
  },
  department: {
    fontSize: 11,
    color: colors.secondary,
    marginTop: 2,
  },
  actions: {
    flexDirection: 'row',
  },
  editButton: {
    backgroundColor: colors.secondary,
    padding: 6,
    borderRadius: 6,
    marginRight: 6,
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButton: {
    backgroundColor: colors.danger,
    padding: 6,
    borderRadius: 6,
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardFooter: {
    flexDirection: 'row',
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  footerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  footerText: {
    fontSize: 11,
    color: colors.gray,
    marginLeft: 4,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 14,
    color: colors.gray,
    marginTop: 12,
  },
  emptyButton: {
    marginTop: 16,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: colors.secondary,
    borderRadius: 8,
  },
  emptyButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
});

export default EmployeeListScreen;