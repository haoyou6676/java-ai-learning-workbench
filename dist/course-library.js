import {webCourses} from './courses-web.js';
import {backendCourses} from './courses-backend.js';
import {databaseCourses} from './courses-databases.js';
import {dataCourses} from './courses-data-ai.js';
import {aiFoundation} from './course-ai-foundations.js';
import {aiSoftware} from './course-ai-software.js';
import {wpsCourse, jianyingCourse} from './course-popular-software.js';
import {mobileCourses} from './courses-mobile.js';
import {engineeringCourses} from './courses-engineering.js';
import {algorithmsDefinition} from './course-algorithms.js';
import {softwareTestingDefinition} from './course-software-testing.js';
import {extendSubject} from './course-authoring.js';
import {dataExtensions} from './course-data-extensions.js';
import {databaseExtensions} from './course-database-extensions.js';
import {engineeringExtensions} from './course-engineering-extensions.js';
import {mobileExtensions} from './course-mobile-extensions.js';
import {practiceExtensions} from './course-practice-extensions.js';
import {dataFollowups} from './course-data-followups.js';
import {platformFollowups} from './course-platform-followups.js';
import {engineeringFollowups} from './course-engineering-followups.js';
import {verificationPractice} from './course-verification-practice.js';
import {dataCoreAdditions} from './course-data-core-additions.js';
import {platformCoreAdditions} from './course-platform-core-additions.js';
import {engineeringCoreAdditions} from './course-engineering-core-additions.js';
import {dataProjects} from './course-data-projects.js';
import {platformProjects} from './course-platform-projects.js';
import {deliveryProjects} from './course-delivery-projects.js';
import {reliabilityPractice} from './course-reliability-practice.js';
import {platformPractice} from './course-platform-practice.js';
import {algorithmPractice} from './course-algorithm-practice.js';
import {dataCompletion} from './course-data-completion.js';
import {databaseCompletion} from './course-database-completion.js';
import {mobileCompletion} from './course-mobile-completion.js';
import {toolsCompletion} from './course-tools-completion.js';
import {dataAdvanced} from './course-data-advanced.js';
import {deliveryAdvanced} from './course-delivery-advanced.js';
import {dataProjectPractice} from './course-data-project-practice.js';
import {appProjectPractice} from './course-app-project-practice.js';
import {engineeringProjectPractice} from './course-engineering-project-practice.js';
import {dataCore} from './course-core-data.js';
import {languageCore} from './course-core-language.js';
import {platformCore} from './course-core-platform.js';
import {engineeringCore} from './course-core-engineering.js';

import { aiPaths } from './course-paths-ai.js';
import { buildPaths } from './course-paths-build.js';
import { toolPaths } from './course-paths-tools.js';
import { professionalPaths } from './course-paths-professional.js';
import { ncrePaths } from './course-paths-ncre.js';

const extensions = {...dataExtensions, ...databaseExtensions, ...engineeringExtensions, ...mobileExtensions, ...practiceExtensions};
const followups = {...dataFollowups, ...platformFollowups, ...engineeringFollowups};
const coreAdditions = {...dataCoreAdditions, ...platformCoreAdditions, ...engineeringCoreAdditions};
const projects = {...dataProjects, ...platformProjects, ...deliveryProjects};
const completion = {...dataCompletion, ...databaseCompletion, ...mobileCompletion, ...toolsCompletion};
const advanced = {...dataAdvanced, ...deliveryAdvanced};
const projectPractice = {...dataProjectPractice, ...appProjectPractice, ...engineeringProjectPractice};
const coreTopics = {...dataCore, ...languageCore, ...platformCore, ...engineeringCore};
export const libraryDefinitions = [
 ...webCourses, ...backendCourses, ...databaseCourses, ...dataCourses, ...mobileCourses, ...engineeringCourses,
 ...aiPaths, ...buildPaths, ...toolPaths, ...ncrePaths, ...professionalPaths,
 algorithmsDefinition, softwareTestingDefinition, aiFoundation, aiSoftware, wpsCourse, jianyingCourse,
].map(definition => {
 const id = definition[0];
 const added = [...(extensions[id] || []), ...(followups[id] || []), ...(verificationPractice[id] || []), ...(coreAdditions[id] || []), ...(projects[id] || []), ...(reliabilityPractice[id] || []), ...(platformPractice[id] || []), ...(id === 'algorithms' ? algorithmPractice : []), ...(completion[id] || []), ...(advanced[id] || []), ...(projectPractice[id] || []), ...(coreTopics[id] || [])];
 return added.length ? extendSubject(definition, added) : definition;
});
