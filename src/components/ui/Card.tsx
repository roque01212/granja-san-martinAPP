import { PropsWithChildren } from 'react';import { StyleSheet,View,ViewStyle,StyleProp } from 'react-native';import { colors,radius,shadow,spacing } from '@/theme/tokens';
export function Card({children,style,padded=true}:{children:React.ReactNode;style?:StyleProp<ViewStyle>;padded?:boolean}){return <View style={[styles.card,padded&&styles.padded,style]}>{children}</View>}
const styles=StyleSheet.create({card:{backgroundColor:colors.paper,borderRadius:radius.lg,borderWidth:1,borderColor:colors.borderSoft,...shadow},padded:{padding:spacing.md}});
