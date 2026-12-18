import {Box, Button, SvgIcon} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import LibraryBooksOutlinedIcon from '@mui/icons-material/LibraryBooksOutlined';
import SlideshowIcon from '@mui/icons-material/Slideshow';
import LanguageIcon from '@mui/icons-material/Language';
import GitHubIcon from '@mui/icons-material/GitHub';

import { PublicationUrls } from '../../../types/publication';

const PdfFileIcon = () => (
    <SvgIcon>
        <path
            d="M5 2.75h8.75L19 8v13.25H5V2.75Zm8.75 0V8H19"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
        />
        <path
            d="M9 17.5c-1 0-.4-1.4 1.2-2.2 1.8-.9 4.9-1.3 5.5-.4.5.8-.8 1.3-1.8.7-1.5-.9-2.9-3.4-3-4.6-.1-1.1 1-1.4 1.1-.1.2 1.9-1.8 6.6-3 6.6Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.05"
            strokeLinejoin="round"
        />
    </SvgIcon>
);

const ResourceLinks = ({
                           pdfUrl,
                           paperUrl,
                           preprintUrl,
                           paperWebsiteUrl,
                           presentationUrl,
                           githubUrl,
                       }: PublicationUrls) => {
    const theme = useTheme();

    const links = [
        {
            name: 'PDF',
            icon: <PdfFileIcon />,
            url: pdfUrl,
            color: theme.palette.text.primary
        },
        {
            name: 'Paper',
            icon: <PdfFileIcon />,
            url: paperUrl,
            color: theme.palette.text.primary
        },
        {
            name: 'Preprint',
            icon: <LibraryBooksOutlinedIcon />,
            url: preprintUrl,
            color: theme.palette.text.primary
        },
        {
            name: 'Website',
            icon: <LanguageIcon />,
            url: paperWebsiteUrl,
            color: theme.palette.text.primary
        },
        {
            name: 'Presentation',
            icon: <SlideshowIcon />,
            url: presentationUrl,
            color: theme.palette.text.primary
        },
        {
            name: 'GitHub',
            icon: <GitHubIcon />,
            url: githubUrl,
            color: theme.palette.text.primary
        },
    ].filter(link => !!link.url); // Only show links with valid URLs

    return (
        <Box sx={{ display: 'flex', gap: 0.25, flexWrap: 'wrap' }}>
            {links.map(link => (
                <Button
                    key={link.name}
                    component="a"
                    href={link.url!}
                    target="_blank"
                    rel="noopener noreferrer"
                    startIcon={link.icon}
                    sx={{
                        color: link.color,
                        textTransform: 'none',
                        backgroundColor: 'transparent',
                        borderRadius: 1.5,
                        px: 1,
                        py: 0.375,
                        minWidth: 0,
                        '& .MuiButton-startIcon': {
                            marginRight: '4px',
                            '& > *:first-of-type': {
                                fontSize: '1rem',
                            },
                        },
                        '&:hover': {
                            color: '#0047BB',
                            backgroundColor: 'transparent',
                        },
                    }}
                >
                    {link.name}
                </Button>
            ))}
        </Box>
    );
};

export default ResourceLinks;
