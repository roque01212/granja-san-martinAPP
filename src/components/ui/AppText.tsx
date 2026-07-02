import { PropsWithChildren } from 'react';
import { StyleProp, Text, TextStyle } from 'react-native';
import { colors, typography } from '@/theme/tokens';
type Variant='title'|'subtitle'|'body'|'label'|'caption'|'data';
export function AppText({children,variant='body',color=colors.graphite,style,numberOfLines}:{children:React.ReactNode;variant?:Variant;color?:string;style?:StyleProp<TextStyle>;numberOfLines?:number}){return <Text numberOfLines={numberOfLines} style={[{color},styles[variant],style]}>{children}</Text>}
const styles:Record<Variant,TextStyle>={title:{fontFamily:typography.heading,fontSize:28,lineHeight:34,letterSpacing:-.6},subtitle:{fontFamily:typography.headingMedium,fontSize:19,lineHeight:25,letterSpacing:-.2},body:{fontFamily:typography.body,fontSize:16,lineHeight:23},label:{fontFamily:typography.bodyBold,fontSize:14,lineHeight:18},caption:{fontFamily:typography.bodyMedium,fontSize:12,lineHeight:16},data:{fontFamily:typography.heading,fontSize:22,lineHeight:28,fontVariant:['tabular-nums']}};
