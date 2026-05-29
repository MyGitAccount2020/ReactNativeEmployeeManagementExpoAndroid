import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import colors from '../../styles/colors';

const EmployeeCard = ({ employee, onPress, onEdit, onDelete }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(employee)}>
      <View style={styles.cardHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {employee.name.charAt(0).toUpperCase()}
          </Text>
        </View>
        <View style={styles.cardInfo}>
          <Text style={styles.employeeName}>{employee.name}</Text>
          <Text style={styles.employeePosition}>{employee.position}</Text>
          <Text style={styles.employeeDepartment}>{employee.department}</Text>
        </View>
        <View style={styles.cardActions}>
          <TouchableOpacity onPress={() => onEdit(employee)} style={styles.actionButton}>
            <Icon name="edit" size={20} color={colors.secondary} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => onDelete(employee.id)} style={styles.actionButton}>
            <Icon name="delete" size={20} color={colors.danger} />
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.cardFooter}>
        <View style={styles.footerItem}>
          <Icon name="attach-money" size={16} color={colors.gray} />
          <Text style={styles.footerText}>${employee.salary}</Text>
        </View>
        <View style={styles.footerItem}>
          <Icon name="email" size={16} color={colors.gray} />
          <Text style={styles.footerText}>{employee.email}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 10,
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 16,
    elevation: 3,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: colors.white,
    fontSize: 20,
    fontWeight: 'bold',
  },
  cardInfo: {
    flex: 1,
  },
  employeeName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.dark,
  },
  employeePosition: {
    fontSize: 14,
    color: colors.gray,
    marginTop: 2,
  },
  employeeDepartment: {
    fontSize: 12,
    color: colors.secondary,
    marginTop: 2,
  },
  cardActions: {
    flexDirection: 'row',
  },
  actionButton: {
    padding: 8,
    marginLeft: 4,
  },
  cardFooter: {
    flexDirection: 'row',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  footerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  footerText: {
    fontSize: 12,
    color: colors.gray,
    marginLeft: 4,
  },
});

export default EmployeeCard;