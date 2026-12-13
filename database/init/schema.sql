SELECT 'CREATE DATABASE nanomaterials_database'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'nanomaterials_database');

CREATE TYPE Point_type AS ENUM ('Border','Noise','Core','Outlier');
CREATE TYPE User_access_levels AS ENUM ('Default','Admin');

CREATE TABLE IF NOT EXISTS Analysis_Parameters(
        Analysis_run_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        Model_name TEXT,
        Model_checkpoint TEXT,
        Pipeline_version TEXT,
        Points_per_side int,
        Pred_iou_thresh float,
        Stability_score_thresh float,
        Box_nms_thresh float,
        Crop_n_layers int,
        Crop_nms_thresh int,
        Min_mask_region_area float
);

CREATE TABLE IF NOT EXISTS "User"(
        User_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        Access_level User_access_levels
);

CREATE TABLE IF NOT EXISTS Image(
        Image_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        "Source" VARCHAR(256),
        Contributor VARCHAR(128),
        Height float,
        Width float,
        Contribution_date TIMESTAMPTZ,
        Bbox_count int,
        Mean_r float,
        Mean_g float,
        Mean_B float,
        Background boolean
);

CREATE TABLE IF NOT EXISTS "Domain"(
        Image_id INT REFERENCES Image(image_id) ON DELETE CASCADE,
        Domain_id INT,
        Experiment_id int,
        Thickness float,
        Mean_r float,
        Mean_g float,
        Mean_b float,
		PRIMARY KEY(Image_id,Domain_id)
);

CREATE TABLE IF NOT EXISTS Experiment(
        Experiment_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        Image_id INT REFERENCES Image(Image_id) ON DELETE CASCADE,
        Analysis_run_id INT REFERENCES Analysis_Parameters(Analysis_run_id),
		Mask_confidence float,
		Stability_score float,
		Mask_data ByteA,
		Coverage_ratio float,
		Mask_area float,
		Executed_at TIMESTAMPTZ,
		Status TEXT
);

CREATE TABLE IF NOT EXISTS Detected_Flakes(
        Detected_flake_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        Image_id int REFERENCES Image(image_id) ON DELETE CASCADE,
		Domain_id int,
        Experiment_id int REFERENCES Experiment(experiment_id) ON DELETE CASCADE,
        Bbox_x1 float,
        Bbox_x2 float,
        Bbox_delta_y float,
        Area float,
        Perimeter float,
        Aspect_ratio float,
        Circularity float,
        Orientation float,
        Solidity float,
        Mean_r float,
        Mean_g float,
        Mean_b float,
        Variance_r float,
        Variance_g float,
        Variance_b float,
        Edge_roundness float,
        Centroid float,
        Nearest_neighbor_distance float,
        Bbox_width float,
        Contrast_r float,
        Contrast_g float,
        Contrast_b float,
        Flake_level int,
    	FOREIGN KEY (Image_id, Domain_id) REFERENCES "Domain"(Image_id, Domain_id)
);
CREATE TABLE IF NOT EXISTS Clustering_Data(
        Cluster_run_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        Analysis_run_id INT REFERENCES Analysis_Parameters(Analysis_run_id),
        Algorithm VARCHAR(50),
        Parameters JSONB,
        Features_used JSONB,
        Normalization VARCHAR(50),
        Cluster_count int,
        Noise_count int,
        Silhouette_score REAL,
        Cluster_label int,
        Flake_count int,
        Flake_density float
);


CREATE TABLE IF NOT EXISTS Cluster_Membership(
        Clustering_run_id INT REFERENCES Clustering_data(Cluster_run_id),
        Detected_flake_id INT REFERENCES Detected_flakes(Detected_flake_id),
		PRIMARY KEY(Clustering_run_id,Detected_flake_id)
);

CREATE TABLE IF NOT EXISTS Spatial_Analysis(
        Detected_flake_id INT REFERENCES Detected_flakes(Detected_flake_id),
        Experiment_id INT REFERENCES Experiment(Experiment_id) ON DELETE CASCADE,
        Nearest_neighbor_distance float,
        Neighborhood_density float,
        Distance_units VARCHAR(30),
        Individual_silhouette_score float,
        type_of_point Point_type,
		PRIMARY KEY(Detected_flake_id,Experiment_id)
);

CREATE TABLE IF NOT EXISTS User_Domain_Groups(
        Image_id INT REFERENCES Image(image_id) ON DELETE CASCADE,
        User_id INT REFERENCES "User"(User_id) ON DELETE CASCADE,
		Domain_id INT,
        Domain_Group_Classification VARCHAR(50),
		PRIMARY KEY(Domain_id,Image_id,User_id),
		FOREIGN KEY (Image_id, Domain_id) REFERENCES "Domain"(Image_id, Domain_id)
);


CREATE TABLE IF NOT EXISTS Concrete_Flakes(
        Detected_flake_id INT REFERENCES Detected_Flakes(detected_flake_id),
        Image_id INT REFERENCES Image(image_id) ON DELETE CASCADE,
        Physical_flake_id INT,
		PRIMARY KEY(Detected_flake_id,Image_id)
);