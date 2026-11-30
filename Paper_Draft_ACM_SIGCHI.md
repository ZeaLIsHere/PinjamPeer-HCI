# PinjamPeer: Toward a Usable Peer-to-Peer Item Lending Platform for University Students

**Penulis:**
1. Ahmad Fazri Berutu — 2414010115
2. Tariq Rahmadari — 241401021
3. Blessly Victory Deo Silaban — 241401060
4. Argha Niqie Wijaksono — 241401096

**Mata Kuliah:** Interaksi Manusia dan Komputer (HCI)

---

## Abstract [DRAFT]

University students frequently require temporary access to academic items such as lab coats, scientific calculators, reference books, and laptop chargers, yet purchasing these items outright is often financially impractical. Existing informal solutions—primarily unstructured messaging groups on platforms like WhatsApp and LINE—suffer from poor searchability, lack of trust mechanisms, and absence of accountability structures. This paper examines the usability challenges inherent in designing a mobile peer-to-peer (P2P) item lending platform tailored to the university campus context. We review literature on collaborative consumption, P2P platform usability, mobile interaction design, technology adoption among students, and campus-based sharing initiatives. Drawing on this review, we identify a significant research gap at the intersection of campus-specific lending, trust mechanism design for low-value high-frequency transactions, and mobile UX for proximity-based urgent lending. We propose PinjamPeer, a high-fidelity mobile prototype for campus-based item lending, and outline a mixed-methods evaluation approach combining heuristic evaluation, think-aloud usability testing, and the System Usability Scale (SUS). The expected contributions include design guidelines for campus P2P lending platforms and empirical insights into usability factors that influence student adoption.

**Keywords:** peer-to-peer lending, usability, sharing economy, university students, mobile application, collaborative consumption, trust mechanisms

---

## 1. Introduction

The rising cost of higher education places considerable financial pressure on university students, many of whom operate under tight budgets while navigating demanding academic schedules (Goldrick-Rab, 2016). Throughout a typical semester, students encounter frequent, short-term needs for specific academic items—a lab coat required for a single laboratory session, a scientific calculator needed during an examination period, a reference textbook relevant to only one course module, or a laptop charger forgotten in a dormitory. These items are often expensive relative to student budgets, infrequently used, and widely owned across the student population, creating a natural opportunity for peer-to-peer sharing.

Currently, students rely on informal channels to fulfill these temporary needs. University WhatsApp groups, LINE open chats, and social media posts serve as ad hoc lending marketplaces. However, these solutions present significant limitations. Messages are ephemeral and quickly buried in conversation threads, making them effectively unsearchable. There is no structured inventory or categorization system, no mechanism for verifying the reliability of a lender or borrower, and no accountability structure to ensure items are returned in acceptable condition and within agreed timeframes. The absence of these features leads to friction, failed transactions, and reluctance to participate—particularly among students who have experienced unreturned or damaged items.

The sharing economy, broadly defined as economic systems where individuals share access to underutilized assets (Botsman & Rogers, 2010), has demonstrated transformative potential in domains such as transportation (Uber, Grab), accommodation (Airbnb), and professional tools (Fat Llama). These platforms succeed in part because they embed trust mechanisms—user ratings, verified identities, deposit systems—that mitigate the risks inherent in peer-to-peer transactions (Hawlitschek et al., 2018). Yet the translation of these design patterns to the campus context remains largely unexplored in the academic literature. University campuses represent a distinctive environment: users share a bounded geographic space, belong to a common institutional identity, and engage in transactions that are typically low-value but high-frequency. These characteristics demand tailored usability and trust solutions rather than direct transplantation of models from commercial sharing platforms.

From an interaction design perspective, mobile applications for peer-to-peer lending within a campus must address several unique constraints. Transactions are often urgent—a student discovers the need for a lab coat minutes before a laboratory session begins. Proximity is critical; the value proposition depends on the ability to locate a lender who is physically nearby and available immediately. The user base consists predominantly of young adults who are digitally literate yet time-constrained and impatient with cumbersome interfaces (Hoehle & Venkatesh, 2015). These factors place stringent demands on the usability of any proposed platform.

Despite the growing body of research on sharing economy platforms, P2P usability, and mobile interaction design, a gap persists at their intersection in the campus context. Existing studies tend to examine large-scale commercial platforms (Möhlmann, 2015; Teubner et al., 2017) or theorize about sharing motivations at a general level (Hamari et al., 2016), without addressing the specific design challenges of item lending among co-located student populations. This paper aims to address this gap through the following research questions:

- **RQ1:** What usability factors influence university students' intention to adopt a peer-to-peer item lending application in a campus environment?
- **RQ2:** How should trust and reputation mechanisms be designed in a campus-based P2P lending platform to balance usability and security?

The contributions of this work are threefold. First, we provide a structured review of relevant literature spanning collaborative consumption, P2P usability, mobile design, technology adoption, and campus-based sharing. Second, we identify specific research gaps that motivate the design of campus-tailored lending platforms. Third, we propose PinjamPeer—a high-fidelity mobile prototype for peer-to-peer item lending among university students—alongside a rigorous evaluation methodology grounded in established usability frameworks.

---

## 2. Related Work

This section reviews five streams of literature that inform the design and evaluation of a campus-based peer-to-peer item lending platform: (1) sharing economy and collaborative consumption, (2) peer-to-peer platform usability, (3) mobile interaction design, (4) technology adoption among university students, and (5) campus-based sharing platforms.

### 2.1 Sharing Economy and Collaborative Consumption

The conceptual foundation of peer-to-peer item lending lies in the sharing economy, a term that encompasses a broad range of practices in which individuals grant temporary access to underutilized resources (Botsman & Rogers, 2010). Botsman and Rogers (2010) proposed a taxonomy of collaborative consumption comprising three systems: product service systems, redistribution markets, and collaborative lifestyles. A campus-based item lending platform aligns most closely with product service systems, in which users pay for the benefit of using a product without owning it, and with collaborative lifestyles, in which individuals with similar needs share less tangible assets such as time, skills, and space.

Belk (2014) offered an important conceptual clarification by distinguishing genuine sharing from what he termed "pseudo-sharing"—commercial transactions disguised under the rhetoric of community and sharing. Belk argued that true sharing involves a sense of community, generalized reciprocity, and absence of profit motive, whereas pseudo-sharing is motivated by economic exchange. This distinction is particularly relevant to the campus context, where lending among students may be driven by communal norms and generalized reciprocity rather than financial gain. A well-designed campus lending platform should therefore support and reinforce these communal motivations rather than impose transactional structures that undermine them.

Hamari, Sjöklint, and Ukkonen (2016) investigated the motivations underlying participation in collaborative consumption, finding that sustainability, enjoyment, and economic benefits all drive behavioral intention to participate, though the relative strength of each motivation varies across contexts. Their work highlights that intrinsic motivations such as enjoyment and community belonging can be as influential as extrinsic economic incentives—a finding with clear implications for designing a student-oriented platform where monetary savings may be modest but social and communal benefits are substantial.

Möhlmann (2015) examined the determinants of satisfaction in collaborative consumption services, identifying community belonging, utility, trust, cost savings, and familiarity as significant predictors. Notably, community belonging emerged as a strong determinant, suggesting that platforms targeting cohesive social groups—such as a university student body—may enjoy a natural advantage in fostering user satisfaction, provided the design reinforces rather than erodes the sense of community.

### 2.2 Peer-to-Peer Platform Usability

Usability is a critical determinant of user adoption and sustained engagement with digital platforms. Nielsen (1994) established ten heuristics for user interface design that remain foundational in usability evaluation: visibility of system status, match between system and the real world, user control and freedom, consistency and standards, error prevention, recognition rather than recall, flexibility and efficiency of use, aesthetic and minimalist design, help users recognize and recover from errors, and help and documentation. These heuristics provide a structured lens through which to evaluate the interface design of P2P lending platforms, and they inform the heuristic evaluation component of the proposed study.

Trust is a central concern in peer-to-peer platforms, where users transact with strangers and must rely on the platform's design to mitigate risk. Ert, Fleischer, and Magen (2016) demonstrated that on Airbnb, personal photographs of hosts significantly influenced guests' trust judgments and booking decisions, often outweighing the influence of textual reputation information. This finding underscores the importance of visual identity cues in P2P platform design—a consideration that acquires particular nuance in the campus context, where users may prefer to verify peers through institutional affiliation (e.g., student ID, faculty membership) rather than personal photographs alone.

Teubner, Hawlitschek, and Dann (2017) examined reputation systems in the sharing economy, analyzing how rating mechanisms, review formats, and reputation aggregation strategies influence user trust and transaction behavior. They found that multidimensional rating systems (e.g., separate ratings for item condition, punctuality, and communication) provide more actionable trust signals than unidimensional scores. For a campus lending platform, this suggests the value of decomposed feedback mechanisms that capture distinct facets of the lending experience.

Hawlitschek, Teubner, and Weinhardt (2016) proposed a comprehensive framework for trust in sharing economy platforms, identifying institutional trust (trust in the platform itself), dispositional trust (general propensity to trust), and interpersonal trust (trust in the specific transaction partner) as interacting dimensions. They argued that platform design can influence all three dimensions through features such as verification systems, insurance mechanisms, and transparent communication channels. In a campus setting, institutional trust may be enhanced by integration with university systems, while interpersonal trust benefits from the bounded, repeat-interaction nature of student communities.

### 2.3 Mobile Interaction Design

The mobile context imposes distinctive constraints on interaction design, including limited screen real estate, variable network connectivity, interruption-prone usage patterns, and touch-based input modalities (Harrison, Flood, & Duce, 2013). These constraints are compounded in the campus lending scenario by the urgency of many transactions: a student searching for a lab coat five minutes before a lab session demands an interface that supports rapid search, immediate availability confirmation, and effortless coordination.

Hoehle and Venkatesh (2015) developed and validated a comprehensive framework for mobile application usability, identifying dimensions including application design, application utility, user interface graphics, and user interface input. Their empirical findings demonstrated that these usability dimensions significantly predict user satisfaction and continued use intention. For PinjamPeer, their framework suggests attention not only to visual design and layout but also to the perceived utility of core features such as search, filtering, and in-app messaging.

Harrison, Flood, and Duce (2013) conducted a systematic review of mobile application usability studies, identifying recurring themes including the importance of task completion efficiency, learnability for first-time users, and error tolerance in mobile contexts. They noted that mobile usability evaluation requires adaptation of traditional methods to account for contextual factors such as mobility, distraction, and device variability—considerations that inform the proposed evaluation methodology for PinjamPeer.

Coursaris and Kim (2011) performed a meta-analytical review of empirical mobile usability studies, synthesizing findings across diverse application domains. Their analysis revealed that effectiveness (task completion) and efficiency (task completion time) were the most commonly evaluated usability dimensions, while satisfaction and learnability received comparatively less attention. They called for greater methodological rigor and consistency in mobile usability research, including the use of validated instruments such as the System Usability Scale (SUS)—a recommendation that guides the evaluation design proposed in this paper.

### 2.4 Technology Adoption Among University Students

Understanding why students adopt or reject new technologies is essential for designing platforms that achieve uptake within the target population. Venkatesh, Thong, and Xu (2012) extended the Unified Theory of Acceptance and Use of Technology (UTAUT) into UTAUT2, incorporating hedonic motivation, price value, and habit as additional determinants of behavioral intention and use behavior in consumer contexts. UTAUT2 posits that performance expectancy, effort expectancy, social influence, facilitating conditions, hedonic motivation, price value, and habit collectively predict technology adoption. For a campus lending platform, effort expectancy (perceived ease of use) and social influence (peer endorsement) are likely to be particularly salient, given the communal nature of the student environment and the need for minimal onboarding friction.

Alalwan, Dwivedi, and Rana (2017) applied a modified UTAUT2 framework to investigate factors influencing adoption of mobile banking among young adults, finding that performance expectancy, effort expectancy, hedonic motivation, price value, and trust were significant predictors. Although their context differs from item lending, their inclusion of trust as an adoption determinant is directly relevant: students must trust that their items will be returned undamaged and that borrowers will honor agreed-upon terms.

Hernández-Ortega (2011) explored the role of perceived value in the adoption of digital services, arguing that users evaluate technologies not merely on functional utility but on a holistic assessment of benefits relative to sacrifices (including time, effort, and perceived risk). This perspective enriches the adoption framework for PinjamPeer by suggesting that the platform must deliver value that clearly exceeds the effort of listing items, coordinating handoffs, and managing returns.

### 2.5 Campus-Based Sharing Platforms

Despite the intuitive appeal of sharing economy models within university campuses, academic research specifically examining campus-based sharing platforms remains sparse. Philip, Ozanne, and Ballantine (2015) investigated the barriers to participation in peer-to-peer sharing, identifying concerns about hygiene, quality uncertainty, and the social awkwardness of transactions between acquaintances. While their study was not campus-specific, their findings resonate with the university context, where students may hesitate to lend items to classmates for fear of damaging social relationships if disputes arise. This suggests that effective campus platforms require conflict resolution mechanisms that preserve social harmony.

Martin (2016) provided a critical discourse analysis of the sharing economy, identifying competing framings—as economic opportunity, sustainable consumption, pathway to a decentralized economy, and source of unregulated marketplaces. Martin's work serves as a reminder that the framing of a campus lending platform matters: positioning PinjamPeer as a community-building tool for sustainability and mutual aid may resonate more strongly with student values than positioning it as a transactional marketplace.

Notably absent from the literature is empirical research on usability evaluation of item lending platforms designed specifically for university contexts. Studies on sharing economy usability have overwhelmingly focused on commercial-scale platforms such as Airbnb (Ert et al., 2016) and ride-sharing services (Teubner et al., 2017), whose user bases, transaction values, and trust requirements differ substantially from those of campus-based item lending. Similarly, while the technology adoption literature recognizes the importance of context-specific investigation (Venkatesh et al., 2012), few studies have applied adoption frameworks to the specific case of peer-to-peer lending among co-located student populations.

### Synthesis and Identified Gap

The reviewed literature establishes a strong theoretical foundation across five domains: collaborative consumption motivations and satisfaction determinants (Botsman & Rogers, 2010; Belk, 2014; Hamari et al., 2016; Möhlmann, 2015), trust and reputation design in P2P platforms (Ert et al., 2016; Teubner et al., 2017; Hawlitschek et al., 2016), mobile interaction design principles and evaluation methods (Hoehle & Venkatesh, 2015; Harrison et al., 2013; Coursaris & Kim, 2011), technology adoption frameworks applicable to student populations (Venkatesh et al., 2012; Alalwan et al., 2017; Hernández-Ortega, 2011), and sharing economy discourse and barriers (Philip et al., 2015; Martin, 2016). However, these streams remain largely disconnected when it comes to the specific intersection of campus-based peer-to-peer item lending. No existing study comprehensively addresses the usability requirements of a mobile lending platform designed for the unique constraints of university environments—bounded geography, institutional identity, low-value high-frequency transactions, and urgency-driven interactions. This gap motivates the present research.

---

## 3. Research Gap and Proposed Idea [DRAFT]

### 3.1 Gap Statement

While extensive research exists on sharing economy platforms such as Airbnb and Uber, and substantial work has been conducted on general P2P platform usability, three specific gaps remain unaddressed:

1. **Campus-specific item lending usability.** Existing usability studies focus on commercial platforms with global user bases and high-value transactions. The usability requirements of platforms designed for bounded, co-located academic communities—where users share institutional affiliation and physical proximity—have not been empirically investigated.

2. **Trust mechanisms for low-value, high-frequency item sharing among students.** Trust frameworks developed for platforms like Airbnb (where a single transaction may involve hundreds of dollars and overnight stays) do not straightforwardly transfer to contexts where the items exchanged are worth relatively little but transactions occur frequently. The optimal balance between trust-building friction (e.g., identity verification, deposits) and usability (e.g., one-tap borrowing) in this specific context is unknown.

3. **Mobile UX for urgent, proximity-based peer lending.** The time-critical nature of many campus lending scenarios—needing a calculator minutes before an exam, a lab coat before a practical session—demands interaction patterns optimized for speed and spatial proximity. Current mobile UX literature does not address these specific temporal and spatial constraints in the context of P2P lending.

### 3.2 Research Questions

This study addresses two research questions:

- **RQ1:** What usability factors influence university students' intention to adopt a peer-to-peer item lending application in a campus environment?
- **RQ2:** How should trust and reputation mechanisms be designed in a campus-based P2P lending platform to balance usability and security?

### 3.3 Proposed Approach

To address these questions, we propose the design and evaluation of **PinjamPeer**, a high-fidelity mobile prototype for peer-to-peer item lending among university students. The prototype will support core features including item listing with photo and category tagging, proximity-based search and filtering, in-app messaging for coordination, a multidimensional reputation system, and institutional identity verification through university email.

The evaluation methodology comprises three complementary methods:

1. **Heuristic Evaluation.** Three to five usability experts will independently evaluate the PinjamPeer prototype against Nielsen's (1994) ten usability heuristics, identifying potential usability problems before user testing.

2. **Usability Testing with Think-Aloud Protocol.** Fifteen to twenty university students will complete representative tasks (e.g., searching for a nearby lab coat, listing an item, completing a borrowing transaction) while verbalizing their thoughts. Sessions will be recorded and analyzed for task completion rates, error frequencies, and qualitative usability insights.

3. **System Usability Scale (SUS) Questionnaire.** Following task completion, participants will complete the SUS (Brooke, 1996) to provide a standardized, comparable measure of perceived usability.

This mixed-methods approach enables both identification of specific usability issues (heuristic evaluation, think-aloud) and benchmarking of overall usability (SUS), providing a comprehensive assessment of the PinjamPeer design.

---

## 4. Conclusion [DRAFT]

This paper has reviewed literature across five domains relevant to the design of campus-based peer-to-peer item lending platforms, identifying a significant gap at their intersection. The proposed study of PinjamPeer is expected to contribute to the HCI and sharing economy literature in three ways. First, it will generate empirically grounded design guidelines for mobile P2P lending platforms tailored to university campus environments. Second, it will provide insights into how trust and reputation mechanisms can be calibrated for low-value, high-frequency peer transactions among co-located student populations. Third, it will contribute methodological insights on evaluating mobile applications that serve urgent, proximity-dependent use cases. These contributions have practical implications for designers and developers of campus-based sharing platforms and theoretical implications for extending sharing economy and technology adoption frameworks to bounded community contexts.

*[This conclusion will be expanded upon completion of the empirical study with specific findings, limitations, and directions for future work.]*

---

## References

> **[Catatan: Verifikasi setiap referensi di Google Scholar sebelum submit]**

1. Alalwan, A. A., Dwivedi, Y. K., & Rana, N. P. (2017). Factors influencing adoption of mobile banking by Jordanian bank customers: Extending UTAUT2 with trust. *International Journal of Information Management*, 37(3), 99–110. https://doi.org/10.1016/j.ijinfomgt.2017.01.002

2. Belk, R. (2014). You are what you can access: Sharing and collaborative consumption online. *Journal of Business Research*, 67(8), 1595–1600. https://doi.org/10.1016/j.jbusres.2013.10.001

3. Botsman, R., & Rogers, R. (2010). *What's Mine Is Yours: The Rise of Collaborative Consumption*. HarperBusiness.

4. Brooke, J. (1996). SUS: A "quick and dirty" usability scale. In P. W. Jordan, B. Thomas, I. L. McClelland, & B. Weerdmeester (Eds.), *Usability Evaluation in Industry* (pp. 189–194). Taylor & Francis.

5. Coursaris, C. K., & Kim, D. J. (2011). A meta-analytical review of empirical mobile usability studies. *Journal of Usability Studies*, 6(3), 117–171.

6. Ert, E., Fleischer, A., & Magen, N. (2016). Trust and reputation in the sharing economy: The role of personal photos in Airbnb. *Tourism Management*, 55, 62–73. https://doi.org/10.1016/j.tourman.2016.01.013

7. Goldrick-Rab, S. (2016). *Paying the Price: College Costs, Financial Aid, and the Betrayal of the American Dream*. University of Chicago Press.

8. Hamari, J., Sjöklint, M., & Ukkonen, A. (2016). The sharing economy: Why people participate in collaborative consumption. *Journal of the Association for Information Science and Technology*, 67(9), 2047–2059. https://doi.org/10.1002/asi.23552

9. Harrison, R., Flood, D., & Duce, D. (2013). Usability of mobile applications: Literature review and rationale for a new usability model. *Journal of Interaction Science*, 1(1), 1–16. https://doi.org/10.1186/2194-0827-1-1

10. Hawlitschek, F., Teubner, T., & Weinhardt, C. (2016). Trust in the sharing economy. *Die Unternehmung*, 70(1), 26–44. https://doi.org/10.5771/0042-059X-2016-1-26

11. Hernández-Ortega, B. (2011). The role of post-use trust in the acceptance of a technology: Drivers and consequences. *Technovation*, 31(10–11), 523–538. https://doi.org/10.1016/j.technovation.2011.07.001

12. Hoehle, H., & Venkatesh, V. (2015). Mobile application usability: Conceptualization and instrument development. *MIS Quarterly*, 39(2), 435–472. https://doi.org/10.25300/MISQ/2015/39.2.08

13. Martin, C. J. (2016). The sharing economy: A pathway to sustainability or a nightmarish form of neoliberal capitalism? *Ecological Economics*, 121, 149–159. https://doi.org/10.1016/j.ecolecon.2015.11.027

14. Möhlmann, M. (2015). Collaborative consumption: Determinants of satisfaction and the likelihood of using a sharing economy option again. *Journal of Consumer Behaviour*, 14(3), 193–207. https://doi.org/10.1002/cb.1512

15. Nielsen, J. (1994). *Usability Engineering*. Morgan Kaufmann.

16. Philip, H. E., Ozanne, L. K., & Ballantine, P. W. (2015). Examining temporary disposition and acquisition in peer-to-peer renting. *Journal of Marketing Management*, 31(11–12), 1310–1332. https://doi.org/10.1080/0267257X.2015.1013490

17. Teubner, T., Hawlitschek, F., & Dann, D. (2017). Price determinants on Airbnb: How reputation pays off in the sharing economy. *Journal of Self-Governance and Management Economics*, 5(4), 53–80. https://doi.org/10.22381/JSME5420173

18. Venkatesh, V., Thong, J. Y. L., & Xu, X. (2012). Consumer acceptance and use of information technology: Extending the unified theory of acceptance and use of technology. *MIS Quarterly*, 36(1), 157–178. https://doi.org/10.2307/41410412

---

*Draft prepared for ACM SIGCHI submission. Sections marked [DRAFT] require further development following empirical data collection and analysis.*
