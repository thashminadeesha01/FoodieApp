import { View, type ViewProps } from 'react-native';

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
};

export function ThemedView({ style, lightColor, darkColor, ...otherProps }: ThemedViewProps) {
  // Always use the light color (white by default)
  const backgroundColor = lightColor ?? '#ede9a0ff';

  return <View style={[{ backgroundColor }, style]} {...otherProps} />;
}
