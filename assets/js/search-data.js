// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-blog",
          title: "Blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-research",
          title: "Research",
          description: "Research on the safety, security, and privacy of large language models across their lifecycle, from the data they learn from, to the models themselves, to the systems they are deployed in.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/research/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-service",
          title: "Service",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/service/";
          },
        },{id: "nav-talks-amp-media",
          title: "Talks &amp; Media",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/talks/";
          },
        },{id: "nav-repositories",
          title: "Repositories",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "post-how-to-make-good-figures-for-scientific-papers",
        
          title: "How to Make Good Figures for Scientific Papers",
        
        description: "A guide on tools, styles, and purposes of figures in research papers, with concrete examples and references.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/figures-for-papers/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-one-paper-for-multi-agent-llms-has-been-accepted-by-the-acl-2025-main-conference",
          title: 'One paper for multi-agent LLMs has been accepted by the ACL 2025 main...',
          description: "",
          section: "News",},{id: "news-one-paper-for-ai4edu-has-been-accepted-by-cikm-2025-demo-track",
          title: 'One paper for AI4Edu has been accepted by CIKM 2025 demo track.',
          description: "",
          section: "News",},{id: "news-one-paper-for-cot-reasoning-of-llms-has-been-released-on-arxiv",
          title: 'One paper for CoT reasoning of LLMs has been released on arXiv.',
          description: "",
          section: "News",},{id: "news-two-papers-have-been-accepted-by-iclr-2026-one-for-reasoning-distillation-of-llms-and-one-for-few-shot-node-classification-with-graph-diffusion",
          title: 'Two papers have been accepted by ICLR 2026: one for reasoning distillation of...',
          description: "",
          section: "News",},{id: "news-one-paper-for-cot-reasoning-of-llms-has-been-accepted-by-acl-2026",
          title: 'One paper for CoT reasoning of LLMs has been accepted by ACL 2026....',
          description: "",
          section: "News",},{id: "news-one-paper-for-protecting-multimodal-data-from-unauthorized-vlm-fine-tuning-has-been-released-on-arxiv",
          title: 'One paper for protecting multimodal data from unauthorized VLM fine-tuning has been released...',
          description: "",
          section: "News",},{id: "news-i-received-the-gold-reviewer-award-from-icml-2026",
          title: 'I received the Gold Reviewer Award from ICML 2026.',
          description: "",
          section: "News",},{id: "news-one-paper-for-protecting-text-data-from-unauthorized-llm-exploitation-has-been-released-on-arxiv",
          title: 'One paper for protecting text data from unauthorized LLM exploitation has been released...',
          description: "",
          section: "News",},{id: "news-our-paper-on-explainable-ai-xai-for-open-ended-evaluation-received-the-best-applied-data-science-paper-award-at-sdm-2026",
          title: 'Our paper on explainable AI (XAI) for open-ended evaluation received the Best Applied...',
          description: "",
          section: "News",},{id: "news-i-will-present-a-tutorial-on-data-evolution-for-recursive-self-improving-ai-at-ieee-bigdata-2026-in-december",
          title: 'I will present a tutorial on data evolution for recursive self-improving AI at...',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%63%7A%68%61%6F%39%33 [%61%74] %61%73%75 [%64%6F%74] %65%64%75", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/chengshuai-z", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=xZQHi0EAAAAJ", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/ChengshuaiZhao0", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/ChengshuaiZhao", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-youtube',
        title: 'YouTube',
        section: 'Socials',
        handler: () => {
          window.open("https://youtube.com/@ChengshuaiZhao0", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
