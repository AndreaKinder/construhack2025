import { Ionicons } from '@expo/vector-icons';
import { StyleProp, TextStyle } from 'react-native';

export function IconSymbol({
    name,
    size = 24,
    color,
    style,
}: {
    name: string;
    size?: number;
    color: string;
    style?: StyleProp<TextStyle>;
    weight?: string; // Unused in Ionicons but kept for compatibility if needed
}) {
    // Mapping from SF Symbols (used in template) to Ionicons
    const mapping: Record<string, keyof typeof Ionicons.glyphMap> = {
        'house.fill': 'home',
        'paperplane.fill': 'paper-plane',
        'chevron.left.forwardslash.chevron.right': 'code-slash',
        'people.fill': 'people',
    };

    const iconName = mapping[name] || 'help-circle';

    return <Ionicons name={iconName} size={size} color={color} style={style} />;
}
