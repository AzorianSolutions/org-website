import {createTheme} from '@mui/material/styles';
export const brand = {navy:'#10243A', blue:'#1769AA', cyan:'#089DB5', lightBlue:'#8BC7F0', slate:'#52677D', surface:'#F3F7FA', body:'#1E293B', border:'#DCE5ED', white:'#FFFFFF', reversedSlate:'#B5C9DB'};
const theme = createTheme({
 palette:{primary:{main:brand.blue,contrastText:brand.white},secondary:{main:brand.navy},text:{primary:brand.body,secondary:brand.slate},background:{default:brand.white,paper:brand.white},divider:brand.border,action:{hover:brand.surface}},
 shape:{borderRadius:12},
 typography:{fontFamily:'"Space Grotesk", Arial, sans-serif',h1:{fontWeight:700,letterSpacing:'-0.045em',lineHeight:1.12},h2:{fontWeight:700,letterSpacing:'-0.025em',lineHeight:1.25},h3:{fontWeight:600,lineHeight:1.3},body1:{lineHeight:1.75},button:{fontWeight:600,textTransform:'none'}},
 components:{
 MuiContainer:{defaultProps:{maxWidth:'lg'}},
 MuiButton:{defaultProps:{disableElevation:true},styleOverrides:{root:{borderRadius:8,minHeight:44,padding:'10px 20px',textTransform:'none'},outlined:{borderColor:brand.blue},contained:{'&:hover':{backgroundColor:brand.navy}}}},
 MuiPaper:{styleOverrides:{root:{backgroundImage:'none'},outlined:{borderColor:brand.border},elevation1:{boxShadow:'0 8px 28px rgba(16,36,58,.08)',border:`1px solid ${brand.border}`}}},
 MuiLink:{defaultProps:{underline:'hover'},styleOverrides:{root:{textUnderlineOffset:'3px'}}},
 MuiTab:{styleOverrides:{root:{textTransform:'none',fontWeight:600,minHeight:48}}},
 MuiDivider:{styleOverrides:{root:{borderColor:brand.border}}},
 MuiListItemIcon:{styleOverrides:{root:{color:brand.blue,minWidth:40}}},
 MuiCssBaseline:{styleOverrides:{body:{color:brand.body,backgroundColor:brand.white},'::selection':{background:brand.lightBlue,color:brand.navy}}}
 }});
export const useTheme = () => theme;
export default useTheme;
