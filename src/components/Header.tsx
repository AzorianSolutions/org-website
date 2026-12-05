import * as React from 'react';
import {Box, Container, AppBar, Toolbar, Button, IconButton, Menu, MenuItem} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import NextLink from 'next/link';
import {usePathname} from 'next/navigation';
import {useAppSelector} from '@/store/store';
export default function Header(){
 const items=useAppSelector(state=>state.ui.navItems);
 const pathname=usePathname();
 const [anchor,setAnchor]=React.useState<HTMLElement|null>(null);
 const active=(path:string)=>path==='/'?pathname==='/':pathname===path||pathname===path+'/'||(path==='/services'&&pathname.startsWith('/services/'))||(path==='/about/company'&&pathname.startsWith('/about/'));
 return <AppBar component="header" position="sticky" elevation={0} sx={{bgcolor:'white',color:'text.primary',borderBottom:1,borderColor:'divider'}}>
 <Container><Toolbar disableGutters sx={{minHeight:{xs:68,md:84},gap:2,justifyContent:'space-between'}}>
 <Box component={NextLink} href="/" aria-label="Azorian Solutions home" sx={{display:'flex',alignItems:'center',minWidth:0}}><Box component="img" src="/brand/signature-horizontal.svg" alt="Azorian Solutions" sx={{display:'block',width:{xs:210,sm:250,md:280},maxWidth:'100%',height:'auto'}}/></Box>
 <Box component="nav" aria-label="Main navigation" sx={{display:{xs:'none',md:'flex'},gap:1,alignItems:'center'}}>{items.map(item=><Button key={item.path} component={NextLink} href={item.path} aria-current={active(item.path)?'page':undefined} variant={item.path==='/contact'?'contained':'text'} sx={active(item.path)&&item.path!='/contact'?{bgcolor:'action.hover'}:{}}>{item.label}</Button>)}</Box>
 <IconButton aria-label="Open navigation" aria-haspopup="menu" aria-expanded={Boolean(anchor)} aria-controls={anchor?'mobile-nav':undefined} onClick={e=>setAnchor(e.currentTarget)} sx={{display:{xs:'inline-flex',md:'none'}}}><MenuIcon/></IconButton>
 <Menu id="mobile-nav" anchorEl={anchor} open={Boolean(anchor)} onClose={()=>setAnchor(null)}>{items.map(item=><MenuItem key={item.path} component={NextLink} href={item.path} selected={active(item.path)} onClick={()=>setAnchor(null)}>{item.label}</MenuItem>)}</Menu>
 </Toolbar></Container></AppBar>;
}
