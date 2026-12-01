import React, { forwardRef, useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import AppText from './AppText';
import { colors, fonts, radius, spacing } from '../../theme';

// Labelled input with inline error/helper text and an optional prefix
// (e.g. "+92"). Placeholders describe the format, never sample personal data.
const TextField = forwardRef(
  (
    {
      label,
      required,
      error,
      helper,
      prefix,
      multiline,
      style,
      inputStyle,
      editable = true,
      ...inputProps
    },
    ref,
  ) => {
    const [focused, setFocused] = useState(false);
    const borderColor = error
      ? colors.danger
      : focused
      ? colors.primary
      : colors.line;

    return (
      <View style={[styles.wrapper, style]}>
        {label ? (
          <AppText variant="label" color="ink" style={styles.label}>
            {label}
            {required ? <AppText variant="label" color="danger"> *</AppText> : null}
          </AppText>
        ) : null}
        <View
          style={[
            styles.field,
            { borderColor },
            focused && styles.focused,
            multiline && styles.multiline,
            !editable && styles.readOnly,
          ]}>
          {prefix ? (
            <View style={styles.prefix}>
              <AppText variant="bodyStrong" color="inkMuted">
                {prefix}
              </AppText>
            </View>
          ) : null}
          <TextInput
            ref={ref}
            {...inputProps}
            editable={editable}
            multiline={multiline}
            placeholderTextColor={colors.inkSubtle}
            onFocus={e => {
              setFocused(true);
              inputProps.onFocus?.(e);
            }}
            onBlur={e => {
              setFocused(false);
              inputProps.onBlur?.(e);
            }}
            style={[styles.input, multiline && styles.inputMultiline, inputStyle]}
            accessibilityLabel={inputProps.accessibilityLabel || label}
          />
        </View>
        {error ? (
          <AppText variant="small" color="danger" style={styles.message}>
            {error}
          </AppText>
        ) : helper ? (
          <AppText variant="small" color="inkMuted" style={styles.message}>
            {helper}
          </AppText>
        ) : null}
      </View>
    );
  },
);

export default TextField;

const styles = StyleSheet.create({
  wrapper: { marginBottom: spacing.lg },
  label: { marginBottom: spacing.sm },
  field: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: radius.sm,
    backgroundColor: colors.white,
  },
  focused: { borderWidth: 1.5 },
  readOnly: { backgroundColor: colors.surface },
  multiline: { minHeight: 110, alignItems: 'flex-start' },
  prefix: {
    paddingLeft: spacing.md,
    paddingRight: spacing.md,
    borderRightWidth: 1,
    borderRightColor: colors.line,
    alignSelf: 'stretch',
    justifyContent: 'center',
  },
  input: {
    flex: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontFamily: fonts.medium,
    fontSize: 16,
    color: colors.ink,
  },
  inputMultiline: { textAlignVertical: 'top', minHeight: 100 },
  message: { marginTop: spacing.xs },
});
