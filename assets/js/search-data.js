// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-agrobot",
    title: "AgRobot",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-resume",
          title: "Resume",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/en/cv/";
          },
        },{id: "nav-resume",
          title: "Resume",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/en/publications/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-scholarly-seminars",
          title: "Scholarly Seminars",
          description: "实验室例会与学术报告",
          section: "Navigation",
          handler: () => {
            window.location.href = "/scholarly%20seminars";
          },
        },{id: "nav-scholarly-seminars",
          title: "Scholarly Seminars",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/en/seminars/";
          },
        },{id: "nav-activities",
          title: "Activities",
          description: "Lab group activities",
          section: "Navigation",
          handler: () => {
            window.location.href = "/en/activities/";
          },
        },{id: "nav-activities",
          title: "Activities",
          description: "实验室集体活动",
          section: "Navigation",
          handler: () => {
            window.location.href = "/activities/";
          },
        },{id: "nav-awards",
          title: "Awards",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/en/awards/";
          },
        },{id: "nav-awards",
          title: "Awards",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/awards/";
          },
        },{id: "nav-members",
          title: "Members",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/en/members/";
          },
        },{id: "nav-members",
          title: "Members",
          description: "Team members of AgRobot",
          section: "Navigation",
          handler: () => {
            window.location.href = "/members/";
          },
        },{id: "dropdown-contact-us",
              title: "Contact Us",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/en/contact/";
              },
            },{id: "dropdown-student-recruitment",
              title: "Student Recruitment",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/en/recruitment/";
              },
            },{id: "dropdown-contact-us",
              title: "Contact Us",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/contact_us/";
              },
            },{id: "dropdown-student-recruitment",
              title: "Student Recruitment",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/student_recruitment/";
              },
            },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Posts",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "activities-实验室集体活动",
          title: '实验室集体活动',
          description: "羽毛球",
          section: "Activities",handler: () => {
              window.location.href = "/activities/Badminton_2026-01-09/";
            },},{id: "activities-实验室集体活动",
          title: '实验室集体活动',
          description: "羽毛球",
          section: "Activities",handler: () => {
              window.location.href = "/activities/Badminton_2026-01-16/";
            },},{id: "activities-汇智同行-共启新章-agrobot团队联欢宴",
          title: '“汇智同行 共启新章：AgRobot团队联欢宴”',
          description: "Annual Meeting",
          section: "Activities",handler: () => {
              window.location.href = "/activities/Annual_Meeting_/";
            },},{id: "activities-实验室集体活动",
          title: '实验室集体活动',
          description: "羽毛球",
          section: "Activities",handler: () => {
              window.location.href = "/activities/Badminton_2026-01-23/";
            },},{id: "projects-ai与机器人赋能特色作物管理技术及研究进展",
          title: 'AI与机器人赋能特色作物管理技术及研究进展',
          description: "美国佛罗里达大学Yiannis AMPATZIDIS教授",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Conferences_2026-01-09/";
            },},{id: "projects-面向集约化果园自主运输的感知技术",
          title: '面向集约化果园自主运输的感知技术',
          description: "俄罗斯联邦金融大学Nikita ANDRIYANOV副教授",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Conferences_Nikita%E5%89%AF%E6%95%99%E6%8E%88/";
            },},{id: "projects-农工综合体中大语言模型参数优化与高效微调应用进展",
          title: '农工综合体中大语言模型参数优化与高效微调应用进展',
          description: "俄罗斯联邦金融大学Petr NIKITIN副教授",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Conferences_Petr%E5%89%AF%E6%95%99%E6%8E%88/";
            },},{id: "projects-现代苹果园的人工智能应用进展",
          title: '现代苹果园的人工智能应用进展',
          description: "俄罗斯国立土地规划大学副校长Vladimir I. SOLOVIEV教授",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Conferences_Vladimir%E6%95%99%E6%8E%88/";
            },},{id: "projects-智慧农业中差异性与数字化权衡的研究进展",
          title: '智慧农业中差异性与数字化权衡的研究进展',
          description: "意大利帕多瓦大学Francesco MARINELLO教授",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Conferences_2026-01-23/";
            },},{id: "projects-实验室组会",
          title: '实验室组会',
          description: "实验室全体成员参与",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Presentions_2026.01.25/";
            },},{id: "projects-人工智能作物状态监测的研究进展",
          title: '人工智能作物状态监测的研究进展',
          description: "希腊雅典农业大学Spyros FOUNTAS教授",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Conferences_2026-01-30/";
            },},{id: "projects-实验室组会",
          title: '实验室组会',
          description: "实验室全体成员参与",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Presentions_2026.02.09/";
            },},{id: "projects-实验室组会",
          title: '实验室组会',
          description: "实验室全体成员参与",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Presentions_2026.03.02/";
            },},{id: "projects-果园全自主机器人技术的研究进展",
          title: '果园全自主机器人技术的研究进展',
          description: "英国哈珀亚当斯大学Fernando Auat CHEEIN教授",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Conferences_2026-03-06/";
            },},{id: "projects-实验室组会",
          title: '实验室组会',
          description: "实验室全体成员参与",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Presentions_2026.03.08/";
            },},{id: "projects-实验室组会",
          title: '实验室组会',
          description: "实验室全体成员参与",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Presentions_2026.03.26/";
            },},{id: "projects-实验室组会",
          title: '实验室组会',
          description: "实验室全体成员参与",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Presentions_2026.04.02/";
            },},{id: "projects-实验室组会",
          title: '实验室组会',
          description: "实验室全体成员参与",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Presentions_2026.04.16/";
            },},{id: "projects-实验室组会",
          title: '实验室组会',
          description: "实验室全体成员参与",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Presentions_2026.05.06/";
            },},{id: "projects-智慧农业ai技术的研究进展",
          title: '智慧农业AI技术的研究进展',
          description: "巴西农业研究公司数字农业中心Jayme Garcia Arnal BARBEDO研究员",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Conferences_2026-05-07/";
            },},{id: "projects-实验室组会",
          title: '实验室组会',
          description: "实验室全体成员参与",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Presentions_2026.05.14/";
            },},{id: "projects-实验室组会",
          title: '实验室组会',
          description: "实验室全体成员参与",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Presentions_2026.05.24/";
            },},{id: "projects-实验室组会",
          title: '实验室组会',
          description: "实验室全体成员参与",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Presentions_2026.06.07/";
            },},{id: "projects-实验室组会",
          title: '实验室组会',
          description: "实验室全体成员参与",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Presentions_2026.06.14/";
            },},{id: "projects-实时机器人田间表型监测技术的研究进展",
          title: '实时机器人田间表型监测技术的研究进展',
          description: "美国佛罗里达大学Changying “Charlie” LI教授",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Conferences_2026-06-23/";
            },},{id: "projects-实验室组会",
          title: '实验室组会',
          description: "实验室全体成员参与",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Presentions_2026.06.23/";
            },},{id: "projects-实验室组会",
          title: '实验室组会',
          description: "实验室全体成员参与",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Presentions_2026.06.28/";
            },},{id: "projects-实验室组会",
          title: '实验室组会',
          description: "实验室全体成员参与",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Presentions_2026.07.06/";
            },},{id: "projects-实验室组会",
          title: '实验室组会',
          description: "实验室全体成员参与",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Presentions_2026.07.13/";
            },},{id: "projects-实验室组会",
          title: '实验室组会',
          description: "实验室全体成员参与",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Presentions_2026.07.20/";
            },},{id: "projects-实验室组会",
          title: '实验室组会',
          description: "实验室全体成员参与",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Presentions_2026.07.27/";
            },},{id: "projects-实验室组会",
          title: '实验室组会',
          description: "实验室全体成员参与",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Presentions_2026.08.03/";
            },},{id: "projects-实验室组会",
          title: '实验室组会',
          description: "实验室全体成员参与",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Presentions_2026.08.12/";
            },},{id: "projects-实验室组会",
          title: '实验室组会',
          description: "实验室全体成员参与",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Presentions_2026.08.28/";
            },},{id: "projects-实验室组会",
          title: '实验室组会',
          description: "实验室全体成员参与",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Presentions_2026.09.05/";
            },},{id: "projects-农业传感与芒果采摘机器人的发展与应用",
          title: '农业传感与芒果采摘机器人的发展与应用',
          description: "澳大利亚中央昆士兰大学Kerry Walsh教授",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Conferences_2026-09-07/";
            },},{id: "projects-实验室组会",
          title: '实验室组会',
          description: "实验室全体成员参与",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Presentions_2026.09.10/";
            },},{id: "projects-实验室组会",
          title: '实验室组会',
          description: "实验室全体成员参与",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Presentions_2026.09.24/";
            },},{id: "projects-实验室组会",
          title: '实验室组会',
          description: "实验室全体成员参与",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Presentions_2026.09.30/";
            },},{id: "projects-人工智能在农业领域的跨学科研究进展",
          title: '人工智能在农业领域的跨学科研究进展',
          description: "澳大利亚新英格兰大学Raymond CHIONG教授",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Conferences_2026-10-15/";
            },},{id: "projects-实验室组会",
          title: '实验室组会',
          description: "实验室全体成员参与",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Presentions_2026.10.20/";
            },},{id: "projects-实验室组会",
          title: '实验室组会',
          description: "实验室全体成员参与",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Presentions_2026.11.3/";
            },},{id: "projects-实验室组会",
          title: '实验室组会',
          description: "实验室全体成员参与",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Presentions_2026.11.12/";
            },},{id: "projects-实验室组会",
          title: '实验室组会',
          description: "实验室全体成员参与",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Presentions_2026.11.23/";
            },},{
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
