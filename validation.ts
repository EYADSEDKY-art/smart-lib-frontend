export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

export const validateEmail = (email: string): ValidationResult => {
  if (!email) {
    return { isValid: false, error: 'البريد الإلكتروني مطلوب' };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (!emailRegex.test(email)) {
    return { isValid: false, error: 'يرجى إدخال بريد إلكتروني صحيح' };
  }

  return { isValid: true };
};

export const validatePassword = (password: string): ValidationResult => {
  if (!password) {
    return { isValid: false, error: 'كلمة المرور مطلوبة' };
  }

  if (password.length < 8) {
    return { isValid: false, error: 'كلمة المرور يجب أن تكون 8 أحرف على الأقل' };
  }

  return { isValid: true };
};

export const validateConfirmPassword = (password: string, confirmPassword: string): ValidationResult => {
  if (!confirmPassword) {
    return { isValid: false, error: 'تأكيد كلمة المرور مطلوب' };
  }

  if (password !== confirmPassword) {
    return { isValid: false, error: 'كلمتا المرور غير متطابقتين' };
  }

  return { isValid: true };
};

export const validateName = (name: string): ValidationResult => {
  if (!name) {
    return { isValid: false, error: 'الاسم مطلوب' };
  }

  if (name.trim().length < 2) {
    return { isValid: false, error: 'الاسم يجب أن يكون حرفين على الأقل' };
  }

  return { isValid: true };
};
