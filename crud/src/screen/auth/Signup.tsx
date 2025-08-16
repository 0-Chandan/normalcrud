import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Animated,
  Easing,
  Alert
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../constant/RootStackParamList';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { baseUrl } from '../../constant/baseUrl';
import axios from 'axios';

const Signup = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [secureTextEntry, setSecureTextEntry] = useState(true);
  const [secureConfirmEntry, setSecureConfirmEntry] = useState(true);
  const [errors, setErrors] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [shakeAnimation] = useState(new Animated.Value(0));

  const validateForm = () => {
    let valid = true;
    const newErrors = { name: '', email: '', password: '', confirmPassword: '' };

    if (!name.trim()) {
      newErrors.name = 'Name is required';
      valid = false;
    }

    if (!email) {
      newErrors.email = 'Email is required';
      valid = false;
    } else if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
      newErrors.email = 'Please enter a valid email';
      valid = false;
    }

    if (!password) {
      newErrors.password = 'Password is required';
      valid = false;
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
      valid = false;
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Confirm your password';
      valid = false;
    } else if (confirmPassword !== password) {
      newErrors.confirmPassword = 'Passwords do not match';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const postuserdata = async (): Promise<void> => {
    try {
      const payload = {
        name: name.trim(),
        email: email.trim(),
        password
      };
      console.log("payload", payload);
      const response = await axios.post(`${baseUrl}/user/create`, payload, {
        withCredentials: true,
        headers: { 'Content-Type': 'application/json' }
      });
      navigation.navigate('Login');
      console.log(response.data);
      Alert.alert('Success', 'Account created successfully!');
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to create account. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const shakeForm = () => {
    Animated.sequence([
      Animated.timing(shakeAnimation, { toValue: 10, duration: 100, easing: Easing.linear, useNativeDriver: true }),
      Animated.timing(shakeAnimation, { toValue: -10, duration: 100, easing: Easing.linear, useNativeDriver: true }),
      Animated.timing(shakeAnimation, { toValue: 10, duration: 100, easing: Easing.linear, useNativeDriver: true }),
      Animated.timing(shakeAnimation, { toValue: 0, duration: 100, easing: Easing.linear, useNativeDriver: true })
    ]).start();
  };

  const handleSignup = () => {
    if (validateForm()) {
      setIsLoading(true); 
        postuserdata();
    
    } else {
      shakeForm();
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}
    >
      <Animated.View style={[styles.innerContainer, { transform: [{ translateX: shakeAnimation }] }]}>
        {/* Title */}
        <View style={styles.logoContainer}>
          <Text style={styles.appName}>Create Account</Text>
          <Text style={styles.tagline}>Sign up to get started</Text>
        </View>

        {/* Form */}
        <View style={styles.formContainer}>
          {/* Name */}
          <View style={styles.inputContainer}>
            <View style={styles.labelContainer}>
              <Text style={styles.label}>Full Name</Text>
              {errors.name ? <Text style={styles.errorText}>{errors.name}</Text> : null}
            </View>
            <View style={[styles.inputWrapper, errors.name ? styles.inputError : null]}>
              <Icon name="person" size={20} color="#666" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Enter your name"
                placeholderTextColor="#999"
                value={name}
                onChangeText={(text) => {
                  setName(text);
                  if (errors.name) setErrors({ ...errors, name: '' });
                }}
              />
              {name.length > 0 && (
                <TouchableOpacity style={styles.clearIcon} onPress={() => setName('')}>
                  <Icon name="cancel" size={18} color="#999" />
                </TouchableOpacity>
              )}
            </View>
          </View>

          {/* Email */}
          <View style={styles.inputContainer}>
            <View style={styles.labelContainer}>
              <Text style={styles.label}>Email Address</Text>
              {errors.email ? <Text style={styles.errorText}>{errors.email}</Text> : null}
            </View>
            <View style={[styles.inputWrapper, errors.email ? styles.inputError : null]}>
              <Icon name="email" size={20} color="#666" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Enter your email"
                placeholderTextColor="#999"
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  if (errors.email) setErrors({ ...errors, email: '' });
                }}
                keyboardType="email-address"
                autoCapitalize="none"
              />
              {email.length > 0 && (
                <TouchableOpacity style={styles.clearIcon} onPress={() => setEmail('')}>
                  <Icon name="cancel" size={18} color="#999" />
                </TouchableOpacity>
              )}
            </View>
          </View>

          {/* Password */}
          <View style={styles.inputContainer}>
            <View style={styles.labelContainer}>
              <Text style={styles.label}>Password</Text>
              {errors.password ? <Text style={styles.errorText}>{errors.password}</Text> : null}
            </View>
            <View style={[styles.inputWrapper, errors.password ? styles.inputError : null]}>
              <Icon name="lock" size={20} color="#666" style={styles.inputIcon} />
              <TextInput
                style={[styles.input, { paddingRight: 50 }]}
                placeholder="Enter your password"
                placeholderTextColor="#999"
                value={password}
                onChangeText={(text) => {
                  setPassword(text);
                  if (errors.password) setErrors({ ...errors, password: '' });
                }}
                secureTextEntry={secureTextEntry}
                autoCapitalize="none"
              />
              <TouchableOpacity onPress={() => setSecureTextEntry(!secureTextEntry)} style={styles.eyeIcon}>
                <Icon name={secureTextEntry ? 'visibility-off' : 'visibility'} size={22} color="#666" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Confirm Password */}
          <View style={styles.inputContainer}>
            <View style={styles.labelContainer}>
              <Text style={styles.label}>Confirm Password</Text>
              {errors.confirmPassword ? <Text style={styles.errorText}>{errors.confirmPassword}</Text> : null}
            </View>
            <View style={[styles.inputWrapper, errors.confirmPassword ? styles.inputError : null]}>
              <Icon name="lock" size={20} color="#666" style={styles.inputIcon} />
              <TextInput
                style={[styles.input, { paddingRight: 50 }]}
                placeholder="Confirm your password"
                placeholderTextColor="#999"
                value={confirmPassword}
                onChangeText={(text) => {
                  setConfirmPassword(text);
                  if (errors.confirmPassword) setErrors({ ...errors, confirmPassword: '' });
                }}
                secureTextEntry={secureConfirmEntry}
                autoCapitalize="none"
              />
              <TouchableOpacity onPress={() => setSecureConfirmEntry(!secureConfirmEntry)} style={styles.eyeIcon}>
                <Icon name={secureConfirmEntry ? 'visibility-off' : 'visibility'} size={22} color="#666" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Signup Button */}
          <TouchableOpacity
            style={[styles.loginButton, (!name || !email || !password || !confirmPassword || isLoading) && styles.disabledButton]}
            onPress={handleSignup}
            disabled={!name || !email || !password || !confirmPassword || isLoading}
            activeOpacity={0.8}
          >
            {isLoading ? <ActivityIndicator color="#FFF" size="small" /> : <Text style={styles.buttonText}>Sign Up</Text>}
          </TouchableOpacity>
        </View>

        {/* Already have account */}
        <View style={styles.signUpContainer}>
          <Text style={styles.signUpText}>Already have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={styles.signUpLink}> Sign In</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA' },
  innerContainer: { flex: 1, paddingHorizontal: 30, justifyContent: 'center' },
  logoContainer: { alignItems: 'center', marginBottom: 40 },
  appName: { fontSize: 28, fontWeight: 'bold', color: '#2E7D32', marginBottom: 5 },
  tagline: { fontSize: 14, color: '#666' },
  formContainer: { marginBottom: 30, backgroundColor: '#FFF', borderRadius: 16, padding: 18, elevation: 3 },
  inputContainer: { marginBottom: 20 },
  labelContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  label: { fontSize: 14, color: '#444', fontWeight: '500' },
  errorText: { fontSize: 12, color: '#E53935', fontWeight: '500' },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F8F9FA', borderRadius: 12, borderWidth: 1, borderColor: '#E0E0E0', paddingHorizontal: 15 },
  inputError: { borderColor: '#E53935', backgroundColor: '#FFEBEE' },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, paddingVertical: 15, fontSize: 16, color: '#333' },
  clearIcon: { padding: 5, marginRight: 5 },
  eyeIcon: { padding: 5 },
  loginButton: { backgroundColor: '#2E7D32', borderRadius: 12, padding: 18, alignItems: 'center', marginTop: 15 },
  disabledButton: { backgroundColor: '#BDBDBD' },
  buttonText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
  signUpContainer: { flexDirection: 'row', justifyContent: 'center', marginTop: 20 },
  signUpText: { color: '#666' },
  signUpLink: { color: '#2E7D32', fontWeight: '600' }
});

export default Signup;
