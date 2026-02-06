# ESLint Configuration - شرح تفصيلي لإعدادات ESLint

## Full Configuration - الكود الكامل

```javascript
// استيراد حزمة ESLint الأساسية التي توفر القواعد الموصى بها
// Import the core ESLint package that provides recommended rules
import js from "@eslint/js";

// استيراد المتغيرات العامة (globals) لبيئات المتصفح و Node.js
// Import global variables for browser and Node.js environments
import globals from "globals";

// استيراد إعدادات React plugin للتعامل مع كود React
// Import React plugin for handling React-specific code
import reactPlugin from "eslint-plugin-react";

// استيراد إعدادات Prettier لتعطيل قواعد ESLint التي تتعارض مع التنسيق
// Import Prettier config to disable ESLint rules that conflict with formatting
import prettier from "eslint-config-prettier";

/** @type {import('eslint').Linter.Config[]} */
// تعريف نوع TypeScript للحصول على IntelliSense في المحرر
// TypeScript type definition to get IntelliSense in the editor

export default [
  // تصدير مصفوفة من كائنات الإعدادات (Flat Config format)
  // Export an array of configuration objects (Flat Config format)

  // ═══════════════════════════════════════════════════════════════
  // 1. القواعد الأساسية الموصى بها من ESLint
  // 1. Core recommended rules from ESLint
  // ═══════════════════════════════════════════════════════════════
  js.configs.recommended,
  // تفعيل القواعد الأساسية الموصى بها للكشف عن الأخطاء الشائعة في JavaScript
  // Enable core recommended rules to catch common JavaScript errors

  // ═══════════════════════════════════════════════════════════════
  // 2. إعدادات React الموصى بها
  // 2. React recommended settings
  // ═══════════════════════════════════════════════════════════════
  {
    ...reactPlugin.configs.flat.recommended,
    // نشر (spread) جميع القواعد الموصى بها من React plugin
    // Spread all recommended rules from React plugin

    settings: {
      // إعدادات خاصة بـ React
      // React-specific settings

      react: {
        version: "detect",
        // الكشف التلقائي عن إصدار React المثبت في المشروع
        // Automatically detect the installed React version in the project
        // هذا يضمن استخدام القواعد المناسبة لإصدار React الخاص بك
        // This ensures the correct rules are applied for your React version
      },
    },
  },

  // ═══════════════════════════════════════════════════════════════
  // 3. دعم JSX Runtime الحديث
  // 3. Modern JSX Runtime support
  // ═══════════════════════════════════════════════════════════════
  reactPlugin.configs.flat["jsx-runtime"],
  // تفعيل دعم JSX runtime الجديد (React 17+)
  // Enable support for the new JSX runtime (React 17+)
  // يسمح باستخدام JSX بدون استيراد React بشكل صريح
  // Allows using JSX without explicitly importing React

  // ═══════════════════════════════════════════════════════════════
  // 4. إعدادات خاصة بملفات JavaScript
  // 4. JavaScript file-specific settings
  // ═══════════════════════════════════════════════════════════════
  {
    files: ["**/*.js"],
    // تطبيق هذه الإعدادات على جميع ملفات .js في المشروع
    // Apply these settings to all .js files in the project
    // النمط ** يعني جميع المجلدات والمجلدات الفرعية
    // The ** pattern means all directories and subdirectories

    languageOptions: {
      // خيارات اللغة والبيئة
      // Language and environment options

      globals: {
        ...globals.browser,
        // إضافة المتغيرات العامة للمتصفح (مثل: window, document, console)
        // Add browser global variables (e.g., window, document, console)

        ...globals.node,
        // إضافة المتغيرات العامة لـ Node.js (مثل: process, __dirname, require)
        // Add Node.js global variables (e.g., process, __dirname, require)
      },

      parserOptions: {
        // خيارات المحلل اللغوي (parser)
        // Parser options

        ecmaFeatures: {
          // ميزات ECMAScript الإضافية
          // Additional ECMAScript features

          jsx: true,
          // تفعيل دعم JSX syntax
          // Enable JSX syntax support
          // يسمح بكتابة كود React بصيغة XML-like
          // Allows writing React code in XML-like syntax
        },
      },
    },

    rules: {
      // قواعد مخصصة لتجاوز الإعدادات الافتراضية
      // Custom rules to override default settings

      "react/no-unescaped-entities": "off",
      // تعطيل التحذير من استخدام علامات اقتباس وأحرف خاصة داخل JSX
      // Disable warning for using quotes and special characters inside JSX
      // مفيد عند كتابة نصوص عادية داخل المكونات
      // Useful when writing plain text inside components
      // مثال: <p>Don't worry</p> لن يعطي تحذير
      // Example: <p>Don't worry</p> won't trigger a warning

      "react/prop-types": "off",
      // تعطيل التحقق من prop-types
      // Disable prop-types validation
      // مفيد إذا كنت تستخدم TypeScript أو لا تحتاج التحقق من الأنواع
      // Useful if you're using TypeScript or don't need type checking
    },
  },

  // ═══════════════════════════════════════════════════════════════
  // 5. تكامل Prettier
  // 5. Prettier integration
  // ═══════════════════════════════════════════════════════════════
  prettier,
  // يجب أن يكون آخر عنصر في المصفوفة
  // Must be the last item in the array
  // يعطل جميع قواعد ESLint التي تتعارض مع تنسيق Prettier
  // Disables all ESLint rules that conflict with Prettier formatting
  // Prettier يصبح المسؤول الوحيد عن تنسيق الكود
  // Prettier becomes the single source of truth for code formatting
];
```

---

## Configuration Overview - نظرة عامة على الإعدادات

This project uses **ESLint Flat Config** to enforce consistent code quality while remaining flexible and maintainable.

يستخدم هذا المشروع **ESLint Flat Config** لفرض جودة كود متسقة مع الحفاظ على المرونة وسهولة الصيانة.

---

## Key Decisions - القرارات الرئيسية

### 1. Core ESLint Rules - القواعد الأساسية

✅ **Enabled** - مفعّلة  
Core ESLint rules are enabled to catch real JavaScript issues early.

القواعد الأساسية لـ ESLint مفعّلة للكشف عن مشاكل JavaScript الحقيقية مبكراً.

---

### 2. React Recommended Rules - قواعد React الموصى بها

✅ **Enabled with Auto-Detection** - مفعّلة مع الكشف التلقائي  
React recommended rules are applied with automatic version detection.

قواعد React الموصى بها مطبقة مع الكشف التلقائي عن الإصدار.

---

### 3. Modern JSX Runtime - JSX Runtime الحديث

✅ **Supported** - مدعوم  
Modern JSX runtime is supported without requiring explicit React imports.

JSX runtime الحديث مدعوم بدون الحاجة لاستيراد React بشكل صريح.

---

### 4. Global Variables - المتغيرات العامة

✅ **Browser + Node.js** - المتصفح + Node.js  
Browser and Node globals are enabled to support tooling and runtime environments.

متغيرات المتصفح و Node.js العامة مفعّلة لدعم الأدوات وبيئات التشغيل.

---

### 5. Code Formatting - تنسيق الكود

✅ **Prettier Integration** - تكامل مع Prettier  
Prettier is used as the single source of truth for code formatting.

Prettier يُستخدم كمصدر وحيد للحقيقة في تنسيق الكود.

---

## Why Flat Config? - لماذا Flat Config؟

### English

Flat Config provides a clearer, more predictable configuration model and aligns with ESLint's future direction. It offers:

- **Simpler structure**: Array-based configuration instead of nested objects
- **Better composability**: Easy to merge and override configurations
- **Improved performance**: Faster configuration resolution
- **Future-proof**: The new standard for ESLint 9+

### العربية

Flat Config يوفر نموذج إعدادات أوضح وأكثر قابلية للتنبؤ ويتماشى مع الاتجاه المستقبلي لـ ESLint. يقدم:

- **بنية أبسط**: إعدادات قائمة على المصفوفات بدلاً من الكائنات المتداخلة
- **قابلية أفضل للتركيب**: سهولة دمج وتجاوز الإعدادات
- **أداء محسّن**: حل أسرع للإعدادات
- **مستقبلي**: المعيار الجديد لـ ESLint 9+

---

## Installation - التثبيت

### Required Packages - الحزم المطلوبة

```bash
npm install --save-dev eslint @eslint/js eslint-plugin-react eslint-config-prettier globals
```

**Explanation - الشرح:**

- `eslint`: الأداة الأساسية للفحص / Core linting tool
- `@eslint/js`: القواعد الأساسية الموصى بها / Core recommended rules
- `eslint-plugin-react`: قواعد خاصة بـ React / React-specific rules
- `eslint-config-prettier`: تعطيل قواعد ESLint المتعارضة مع Prettier / Disable conflicting ESLint rules
- `globals`: تعريفات المتغيرات العامة / Global variable definitions

---

## Usage - الاستخدام

### Run ESLint - تشغيل ESLint

```bash
# فحص جميع ملفات JavaScript
# Check all JavaScript files
npx eslint .

# فحص مع الإصلاح التلقائي
# Check with auto-fix
npx eslint . --fix
```

---

## Common Issues & Solutions - المشاكل الشائعة والحلول

### Issue 1: Missing React Import - مشكلة: استيراد React مفقود

**English:** If you see errors about missing React import, ensure `jsx-runtime` config is included.  
**العربية:** إذا رأيت أخطاء حول استيراد React المفقود، تأكد من تضمين إعدادات `jsx-runtime`.

### Issue 2: Prettier Conflicts - مشكلة: تعارضات Prettier

**English:** Always place `prettier` config as the last item in the array.  
**العربية:** ضع دائماً إعدادات `prettier` كآخر عنصر في المصفوفة.

### Issue 3: Global Variables Undefined - مشكلة: متغيرات عامة غير معرّفة

**English:** Add the appropriate globals (`browser`, `node`) in `languageOptions.globals`.  
**العربية:** أضف المتغيرات العامة المناسبة (`browser`, `node`) في `languageOptions.globals`.

---

## Best Practices - أفضل الممارسات

1. **Keep Prettier Last** - احتفظ بـ Prettier في النهاية  
   Always place Prettier config at the end to avoid conflicts.  
   ضع دائماً إعدادات Prettier في النهاية لتجنب التعارضات.

2. **Use Auto-Detection** - استخدم الكشف التلقائي  
   Let ESLint detect React version automatically.  
   دع ESLint يكتشف إصدار React تلقائياً.

3. **Disable Rules Sparingly** - عطّل القواعد بحذر  
   Only disable rules when absolutely necessary.  
   عطّل القواعد فقط عند الضرورة القصوى.

4. **Document Custom Rules** - وثّق القواعد المخصصة  
   Add comments explaining why you disabled/modified rules.  
   أضف تعليقات توضح لماذا عطّلت/عدّلت القواعد.

---

## Additional Resources - مصادر إضافية

- [ESLint Flat Config Documentation](https://eslint.org/docs/latest/use/configure/configuration-files)
- [ESLint Rules Reference](https://eslint.org/docs/latest/rules/)
- [React ESLint Plugin](https://github.com/jsx-eslint/eslint-plugin-react)
- [Prettier Integration](https://prettier.io/docs/en/integrating-with-linters.html)
