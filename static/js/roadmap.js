document.addEventListener(
    "DOMContentLoaded",
    function () {

        const roadmapSteps =
            document.querySelectorAll(
                ".roadmap-step"
            );

        const overallProgressText =
            document.getElementById(
                "overallProgressText"
            );

        const overallProgressFill =
            document.getElementById(
                "overallProgressFill"
            );

        const completedTopicCount =
            document.getElementById(
                "completedTopicCount"
            );

        const totalTopicCount =
            document.getElementById(
                "totalTopicCount"
            );


        // =====================================================
        // UPDATE ONE ROADMAP STEP
        // =====================================================

        function updateStep(stepElement) {

            const checkboxes =
                stepElement.querySelectorAll(
                    ".topic-checkbox"
                );

            const progressText =
                stepElement.querySelector(
                    "[data-progress-text]"
                );

            const progressFill =
                stepElement.querySelector(
                    "[data-progress-fill]"
                );

            const topicCount =
                stepElement.querySelector(
                    "[data-topic-count]"
                );

            const learningButton =
                stepElement.querySelector(
                    "[data-learning-btn]"
                );

            const saveMessage =
                stepElement.querySelector(
                    "[data-save-message]"
                );


            const total =
                checkboxes.length;


            const completed =
                Array.from(
                    checkboxes
                ).filter(
                    checkbox =>
                        checkbox.checked
                );


            const completedCount =
                completed.length;


            // =================================================
            // CALCULATE PERCENTAGE
            // =================================================

            let percentage = 0;

            if (total > 0) {

                percentage =
                    Math.round(
                        (
                            completedCount
                            /
                            total
                        ) * 100
                    );

            }


            // =================================================
            // UPDATE TEXT
            // =================================================

            if (progressText) {

                progressText.textContent =
                    percentage + "%";

            }


            // =================================================
            // UPDATE BAR
            // =================================================

            if (progressFill) {

                progressFill.style.width =
                    percentage + "%";

            }


            // =================================================
            // UPDATE TOPIC COUNT
            // =================================================

            if (topicCount) {

                topicCount.textContent =
                    completedCount +
                    " / " +
                    total +
                    " topics";

            }


            // =================================================
            // UPDATE BUTTON
            // =================================================

            if (learningButton) {

                if (percentage === 100) {

                    learningButton.innerHTML =
                        '<i class="fa-solid fa-circle-check"></i> Completed';

                }

                else if (percentage > 0) {

                    learningButton.innerHTML =
                        '<i class="fa-solid fa-arrow-right"></i> Continue Learning';

                }

                else {

                    learningButton.innerHTML =
                        '<i class="fa-solid fa-play"></i> Start Learning';

                }

            }


            // =================================================
            // SAVE TO SERVER
            // =================================================

            const skill =
                stepElement.dataset.skill;


            const completedTopics =
                completed.map(
                    checkbox =>
                        checkbox.dataset.topic
                );


            fetch(
                "/roadmap/progress",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({
                        skill: skill,
                        completed_topics:
                            completedTopics
                    })
                }
            )
            .then(
                response =>
                    response.json()
            )
            .then(
                data => {

                    if (
                        data.success &&
                        saveMessage
                    ) {

                        saveMessage.classList.add(
                            "show"
                        );


                        setTimeout(
                            function () {

                                saveMessage.classList.remove(
                                    "show"
                                );

                            },
                            1500
                        );

                    }

                }
            )
            .catch(
                error => {

                    console.error(
                        "Progress save error:",
                        error
                    );

                }
            );


            // Update overall progress
            updateOverallProgress();

        }


        // =====================================================
        // UPDATE OVERALL ROADMAP PROGRESS
        // =====================================================

        function updateOverallProgress() {

            const allCheckboxes =
                document.querySelectorAll(
                    ".topic-checkbox"
                );


            const total =
                allCheckboxes.length;


            const completed =
                Array.from(
                    allCheckboxes
                ).filter(
                    checkbox =>
                        checkbox.checked
                ).length;


            let percentage = 0;


            if (total > 0) {

                percentage =
                    Math.round(
                        (
                            completed
                            /
                            total
                        ) * 100
                    );

            }


            // Overall percentage
            if (overallProgressText) {

                overallProgressText.textContent =
                    percentage + "%";

            }


            // Overall progress bar
            if (overallProgressFill) {

                overallProgressFill.style.width =
                    percentage + "%";

            }


            // Completed count
            if (completedTopicCount) {

                completedTopicCount.textContent =
                    completed +
                    " topics completed";

            }


            // Total count
            if (totalTopicCount) {

                totalTopicCount.textContent =
                    total +
                    " total topics";

            }

        }


        // =====================================================
        // CHECKBOX EVENTS
        // =====================================================

        roadmapSteps.forEach(
            function (stepElement) {

                const checkboxes =
                    stepElement.querySelectorAll(
                        ".topic-checkbox"
                    );


                checkboxes.forEach(
                    function (checkbox) {

                        checkbox.addEventListener(
                            "change",
                            function () {

                                updateStep(
                                    stepElement
                                );

                            }
                        );

                    }
                );


                // Initial state
                updateStepUIOnly(
                    stepElement
                );

            }
        );


        // =====================================================
        // INITIAL UI ONLY
        // =====================================================

        function updateStepUIOnly(
            stepElement
        ) {

            const checkboxes =
                stepElement.querySelectorAll(
                    ".topic-checkbox"
                );

            const progressText =
                stepElement.querySelector(
                    "[data-progress-text]"
                );

            const progressFill =
                stepElement.querySelector(
                    "[data-progress-fill]"
                );

            const topicCount =
                stepElement.querySelector(
                    "[data-topic-count]"
                );

            const learningButton =
                stepElement.querySelector(
                    "[data-learning-btn]"
                );


            const total =
                checkboxes.length;


            const completed =
                Array.from(
                    checkboxes
                ).filter(
                    checkbox =>
                        checkbox.checked
                ).length;


            let percentage = 0;


            if (total > 0) {

                percentage =
                    Math.round(
                        (
                            completed
                            /
                            total
                        ) * 100
                    );

            }


            if (progressText) {

                progressText.textContent =
                    percentage + "%";

            }


            if (progressFill) {

                progressFill.style.width =
                    percentage + "%";

            }


            if (topicCount) {

                topicCount.textContent =
                    completed +
                    " / " +
                    total +
                    " topics";

            }


            if (learningButton) {

                if (percentage === 100) {

                    learningButton.innerHTML =
                        '<i class="fa-solid fa-circle-check"></i> Completed';

                }

                else if (percentage > 0) {

                    learningButton.innerHTML =
                        '<i class="fa-solid fa-arrow-right"></i> Continue Learning';

                }

                else {

                    learningButton.innerHTML =
                        '<i class="fa-solid fa-play"></i> Start Learning';

                }

            }

        }


        // Initial overall calculation
        updateOverallProgress();

    }
);