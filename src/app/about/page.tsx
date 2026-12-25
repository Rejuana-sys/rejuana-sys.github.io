import {
  Avatar,
  Button,
  Column,
  Heading,
  Icon,
  IconButton,
  Media,
  Tag,
  Text,
  Meta,
  Schema,
  Row,
  SmartLink,
} from "@once-ui-system/core";
import { baseURL, about, person, social } from "@/resources";
import { projectIntro } from "@/resources/academic-projects";
import { canonicalAlternates } from "@/utils/seo";
import TableOfContents from "@/components/about/TableOfContents";
import LabShowcase from "@/components/about/LabShowcase";
import styles from "@/components/about/about.module.scss";
import React from "react";
import { notFound } from "next/navigation";
import { isRouteEnabled } from "@/utils/routes";

export async function generateMetadata() {
  const metadata = Meta.generate({
    title: about.title,
    description: about.description,
    baseURL: baseURL,
    image: "/images/og/rejuana-portfolio.jpg",
    path: about.path,
    alternates: canonicalAlternates(about.path),
  });
  // Meta.generate writes a canonical only alongside language alternates.
  return { ...metadata, alternates: { canonical: metadata.openGraph.url } };
}

export default function About() {
  if (!isRouteEnabled("/about")) notFound();

  const structure = [
    { title: about.intro.title, display: about.intro.display, items: [] },
    { title: about.currentWork.title, display: about.currentWork.display, items: [about.currentWork.role] },
    { title: about.projects.title, display: about.projects.display, items: [] },
    { title: about.labs.title, display: about.labs.display, items: [] },
    { title: about.work.title, display: about.work.display, items: about.work.experiences.map((experience) => `${experience.role}, ${experience.company} (${experience.timeframe})`) },
    { title: about.technical.title, display: about.technical.display, items: about.technical.skills.map((skill) => skill.title) },
    { title: about.certificates.title, display: about.certificates.display, items: about.certificates.entries.map((certificate) => certificate.title) },
    { title: about.studies.title, display: about.studies.display, items: about.studies.institutions.map((institution) => institution.name) },
  ];
  return (
    <Column maxWidth="m">
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={about.title}
        description={about.description}
        path={about.path}
        image={"/images/og/rejuana-portfolio.jpg"}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      {about.tableOfContent.display && (
        <Column
          left="0"
          style={{ top: "50%", transform: "translateY(-50%)" }}
          position="fixed"
          paddingLeft="24"
          gap="32"
          s={{ hide: true }}
        >
          <TableOfContents structure={structure} about={about} />
        </Column>
      )}
      <Row fillWidth s={{ direction: "column" }} horizontal="center">
        {about.avatar.display && (
          <Column
            className={styles.avatar}
            top="64"
            fitHeight
            position="sticky"
            s={{ position: "relative", style: { top: "auto" } }}
            xs={{ style: { top: "auto" } }}
            minWidth="160"
            paddingX="l"
            paddingBottom="xl"
            gap="m"
            flex={3}
            horizontal="center"
          >
            <Avatar src={person.avatar} size="xl" aria-label={person.name} />
            {person.languages && person.languages.length > 0 && (
              <Row wrap gap="8">
                {person.languages.map((language, index) => (
                  <Tag key={index} size="l">
                    {language}
                  </Tag>
                ))}
              </Row>
            )}
          </Column>
        )}
        <Column className={styles.blockAlign} flex={9} maxWidth="40rem">
          <Column
            fillWidth
            minHeight="160"
            vertical="center"
            marginBottom="32"
          >
            {about.calendar.display && (
              <Row
                fitWidth
                border="brand-alpha-medium"
                background="brand-alpha-weak"
                themeBorder="rounded"
                radius="l"
                padding="4"
                gap="8"
                marginBottom="m"
                vertical="center"
                className={styles.blockAlign}
                style={{
                  backdropFilter: "blur(var(--static-space-1))",
                }}
              >
                <Row fit paddingLeft="12">
                  <Icon name="calendar" onBackground="brand-weak" />
                </Row>
                <Row paddingX="8">Schedule a call</Row>
                <IconButton
                  href={about.calendar.link}
                  data-border="rounded"
                  variant="secondary"
                  icon="chevronRight"
                  aria-label="Schedule a call"
                />
              </Row>
            )}
            <Heading className={styles.textAlign} textVariant="display-strong-xl">
              {person.name}
            </Heading>
            <Text
              className={`${styles.textAlign} ${styles.roleSubtitle}`}
              textVariant="heading-default-m"
              onBackground="neutral-weak"
            >
              {person.role}
            </Text>
            {social.length > 0 && (
              <Row
                className={styles.blockAlign}
                paddingTop="20"
                paddingBottom="8"
                gap="8"
                wrap
                horizontal="center"
                fitWidth
                data-border="rounded"
              >
                {social
                  .filter((item) => item.essential)
                  .map(
                    (item) =>
                      item.link && (
                        <React.Fragment key={item.name}>
                          <Row s={{ hide: true }}>
                            <Button
                              key={item.name}
                              href={item.link}
                              prefixIcon={item.icon}
                              data-social-brand={item.name.toLowerCase()}
                              label={item.name}
                              size="s"
                              weight="default"
                              variant="secondary"
                            />
                          </Row>
                          <Row hide s={{ hide: false }}>
                            <IconButton
                              size="l"
                              key={`${item.name}-icon`}
                              href={item.link}
                              icon={item.icon}
                              data-social-brand={item.name.toLowerCase()}
                              variant="secondary"
                              aria-label={item.name}
                            />
                          </Row>
                        </React.Fragment>
                      ),
                  )}
                <Button
                  href="/documents/Rejuana-Afrin-Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  prefixIcon="resumePaper"
                  label="View Resume"
                  aria-label="View Resume (PDF, opens in a new tab)"
                  size="s"
                  weight="default"
                  variant="secondary"
                />
              </Row>
            )}
          </Column>

          {about.intro.display && (
            <>
              <Heading as="h2" id={about.intro.title} textVariant="display-strong-s" marginBottom="m">
                {about.intro.title}
              </Heading>
              <Column textVariant="body-default-l" fillWidth gap="m" marginBottom="xl">
                {about.intro.description}
              </Column>
            </>
          )}

          {about.currentWork.display && (
            <>
              <Heading as="h2" id={about.currentWork.title} className={styles.sectionAnchor} textVariant="display-strong-s" marginBottom="m">
                {about.currentWork.title}
              </Heading>
              <Column fillWidth gap="8" marginBottom="40">
                <Text id={about.currentWork.role} textVariant="heading-strong-l">
                  {about.currentWork.role}
                </Text>
                <Text textVariant="body-default-m" onBackground="neutral-weak">
                  {about.currentWork.description}
                </Text>
              </Column>
            </>
          )}

          {about.projects.display && (
            <>
              <Heading as="h2" id={about.projects.title} className={styles.sectionAnchor} textVariant="display-strong-s" marginBottom="m">
                {about.projects.title}
              </Heading>
              <Column fillWidth gap="m" marginBottom="40">
                <Text textVariant="body-default-l" onBackground="neutral-weak">{projectIntro}</Text>
                <Button href="/work/" size="m" variant="secondary" tone="brand" prefixIcon="grid" label="Explore my projects" style={{ alignSelf: "flex-start" }} />
              </Column>
            </>
          )}

          {about.labs.display && (
            <>
              <Heading as="h2" id={about.labs.title} textVariant="display-strong-s" marginBottom="m">
                {about.labs.title}
              </Heading>
              <LabShowcase entries={about.labs.entries} />
            </>
          )}

          {about.work.display && (
            <>
              <Heading
                as="h2"
                id={about.work.title}
                textVariant="display-strong-s"
                marginBottom="m"
              >
                {about.work.title}
              </Heading>
              <Column fillWidth gap="l" marginBottom="40">
                {about.work.experiences.map((experience, index) => (
                  <Column key={`${experience.company}-${experience.role}-${index}`} fillWidth gap="4" paddingBottom="16" borderBottom={index < about.work.experiences.length - 1}>
                    <Text
                      id={`${experience.role}, ${experience.company} (${experience.timeframe})`}
                      textVariant="heading-strong-l"
                    >
                      {experience.role}
                    </Text>
                    <Text textVariant="body-default-m" onBackground="brand-weak">
                      {experience.company}{experience.employmentType ? ` · ${experience.employmentType}` : ""}
                    </Text>
                    <Text textVariant="body-default-s" onBackground="neutral-weak">
                      {experience.timeframe}
                    </Text>
                    {experience.location && (
                      <Text textVariant="body-default-s" onBackground="neutral-weak">
                        {experience.location}
                      </Text>
                    )}
                    {experience.achievements.length > 0 && (
                      <Column as="ul" gap="8" className="list-disc" paddingLeft="24px" marginTop="8">
                        {experience.achievements.map(
                          (achievement: React.ReactNode, index: number) => (
                            <Text
                              as="li"
                              textVariant="body-default-m"
                              key={`${experience.company}-${index}`}
                            >
                              {achievement}
                            </Text>
                          ),
                        )}
                      </Column>
                    )}
                    {experience.images && experience.images.length > 0 && (
                      <Row fillWidth paddingTop="m" paddingLeft="40" gap="12" wrap>
                        {experience.images.map((image, index) => (
                          <Row
                            key={index}
                            border="neutral-medium"
                            radius="m"
                            minWidth={`${image.width}rem`}
                            height={`${image.height}rem`}
                          >
                            <Media
                              enlarge
                              radius="m"
                              sizes={image.width.toString()}
                              alt={image.alt}
                              src={image.src}
                            />
                          </Row>
                        ))}
                      </Row>
                    )}
                  </Column>
                ))}
              </Column>
            </>
          )}

          {about.technical.display && (
            <>
              <Heading
                as="h2"
                id={about.technical.title}
                textVariant="display-strong-s"
                marginBottom="m"
              >
                {about.technical.title}
              </Heading>
              <ul className={styles.skillGrid} role="list" aria-label="Skills">
                {about.technical.skills.map((skill) => (
                  <li key={skill.title} className={styles.skillTile}>
                    <span id={skill.title} className={styles.skillLabel}>
                      {skill.title}
                    </span>
                    {skill.description && (
                      <span className={styles.skillDescription}>{skill.description}</span>
                    )}
                    {skill.tags && skill.tags.length > 0 && (
                      <Row wrap gap="8">
                        {skill.tags.map((tag, tagIndex) => (
                          <Tag key={`${skill.title}-${tagIndex}`} size="l" prefixIcon={tag.icon}>
                            {tag.name}
                          </Tag>
                        ))}
                      </Row>
                    )}
                  </li>
                ))}
              </ul>
            </>
          )}

          {about.certificates.display && (
            <>
              <Heading
                as="h2"
                id={about.certificates.title}
                textVariant="display-strong-s"
                marginBottom="m"
              >
                {about.certificates.title}
              </Heading>
              <Column fillWidth gap="16" marginBottom="40">
                {about.certificates.entries.length === 0 ? (
                  <Text textVariant="body-default-m" onBackground="neutral-weak">
                    Certificates will be added here.
                  </Text>
                ) : about.certificates.entries.map((certificate, index) => (
                  <Column key={certificate.title} fillWidth gap="8" paddingBottom="16"
                    borderBottom={index < about.certificates.entries.length - 1}>
                    <Text id={certificate.title} textVariant="heading-strong-l">
                      {certificate.href ? <SmartLink href={certificate.href}>{certificate.title}</SmartLink> : certificate.title}
                    </Text>
                    {(certificate.issuer || certificate.issued) && (
                      <Text textVariant="body-default-m" onBackground="brand-weak">
                        {[certificate.issuer, certificate.issued].filter(Boolean).join(" · ")}
                      </Text>
                    )}
                    {certificate.description && (
                      <Text textVariant="body-default-m" onBackground="neutral-weak">
                        {certificate.description}
                      </Text>
                    )}
                  </Column>
                ))}
              </Column>
            </>
          )}

          {about.studies.display && (
            <>
              <Heading
                as="h2"
                id={about.studies.title}
                textVariant="display-strong-s"
                marginBottom="m"
              >
                {about.studies.title}
              </Heading>
              <Column fillWidth gap="l" marginBottom="40">
                {about.studies.institutions.map((institution, index) => (
                  <Column key={`${institution.name}-${index}`} fillWidth gap="4">
                    <Text id={institution.name} textVariant="heading-strong-l">
                      {institution.name}
                    </Text>
                    <Text textVariant="heading-default-xs" onBackground="neutral-weak">
                      {institution.description}
                    </Text>
                  </Column>
                ))}
              </Column>
            </>
          )}

        </Column>
      </Row>
    </Column>
  );
}
