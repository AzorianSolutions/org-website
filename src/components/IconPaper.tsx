import * as React from 'react';
import {Box, Button, Paper, Stack, Typography} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import NextLink from 'next/link';
interface IconPaperProps {className?:string;icon:React.ElementType;title:string;content:string;linkURL?:string;linkText?:string;}
export default function IconPaper({icon:Icon,title,content,className,linkURL,linkText}:IconPaperProps){return <Paper variant="outlined" className={className} sx={{p:{xs:3,md:4},width:'100%',height:'100%',borderTop:'3px solid',borderTopColor:'primary.main'}}><Stack spacing={2} sx={{height:'100%',alignItems:'flex-start'}}><Box sx={{p:1.5,bgcolor:'action.hover',borderRadius:2,color:'primary.main',display:'flex'}}><Icon sx={{fontSize:36}}/></Box><Typography variant="h3" sx={{fontSize:'1.3rem'}}>{title}</Typography><Typography color="text.secondary" sx={{flex:1}}>{content}</Typography>{linkURL&&<Button component={NextLink} href={linkURL} endIcon={<ArrowForwardIcon/>} sx={{px:0}}>{linkText||'Learn more'}</Button>}</Stack></Paper>}
